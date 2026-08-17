"use client";

import { createContext, useReducer, useContext, ReactNode } from "react";
import {
  ApplicationFormValues,
  FormState,
  Action,
  ExperienceErrors,
  ExperienceField,
} from "@/types/apply";
import { fullApplicationSchema } from "@/libs/zod/applyForm";

type Experience = ApplicationFormValues["experiences"][number];

const createExperience = (id: string = crypto.randomUUID()): Experience => ({
  id,
  company: "",
  position: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  portfolioUrl: "",
  resumeFiles: [],
  experiences: [createExperience("1")],
  coverLetter: "",
  referralSource: "",
  agreedToTerms: false,
  agreedToPrivacy: false,
  errors: {},
  experienceErrors: {},
  hasSubmitted: false,
};

// experiences 배열(데이터)만 만들어 반환한다.
// 경력 에러(experienceErrors)는 여기서 다루지 않고 상위 리듀서가 세팅한다.
function experiencesReducer(
  experiences: Experience[],
  action: Action
): Experience[] {
  switch (action.type) {
    case "ADD_EXPERIENCE":
      return [...experiences, createExperience()];
    case "REMOVE_EXPERIENCE":
      return experiences.filter((exp) => exp.id !== action.id);
    case "UPDATE_EXPERIENCE":
      return experiences.map((exp) =>
        exp.id === action.id ? { ...exp, [action.key]: action.value } : exp
      );
    default:
      return experiences;
  }
}

function validateExperiences(experiences: Experience[]): ExperienceErrors {
  const result = fullApplicationSchema.shape.experiences.safeParse(experiences);
  const errors: ExperienceErrors = {};
  if (result.success) return errors;

  result.error.issues.forEach((issue) => {
    const [index, field] = issue.path;
    if (typeof index !== "number" || typeof field !== "string") return;

    const exp = experiences[index];
    if (!exp) return;

    const itemErrors = (errors[exp.id] ??= {});
    (itemErrors[field as ExperienceField] ??= []).push(issue.message);
  });

  return errors;
}

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    // 폼 공통: 1단 필드 업데이트 / 에러 세팅
    case "UPDATE":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "SET_ERRORS":
      return {
        ...state,
        errors: action.errors,
      };
    // 경력 '에러'는 experiences 배열이 아니라 experienceErrors를 건드리므로
    // experiencesReducer가 아니라 여기(SET_ERRORS와 같은 레벨)에서 처리한다.
    case "SET_EXPERIENCE_ERRORS":
      return {
        ...state,
        experienceErrors: action.experienceErrors,
      };
    case "MARK_SUBMITTED":
      return {
        ...state,
        hasSubmitted: true,
      };
    // experiences 배열(데이터) 변경만 experiencesReducer에 위임
    case "ADD_EXPERIENCE":
    case "REMOVE_EXPERIENCE":
    case "UPDATE_EXPERIENCE":
      return {
        ...state,
        experiences: experiencesReducer(state.experiences, action),
      };
    default:
      return state;
  }
}

const ApplyFormContext = createContext<{
  state: FormState;
  handleChange: <K extends keyof ApplicationFormValues>(
    field: K,
    value: FormState[K]
  ) => void;
  runExperienceAction: (action: Action) => void;
  validateForm: () => boolean;
} | null>(null);

export const ApplyFormStateProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 1단 필드: 상태 변경 + 검증.
  // 제출을 한 번 한 뒤에만 실시간 검증(reValidate), 그 전엔 조용히 값만 반영.
  const handleChange = <K extends keyof ApplicationFormValues>(
    field: K,
    value: FormState[K]
  ) => {
    dispatch({ type: "UPDATE", field, value });
    if (!state.hasSubmitted) return;

    const shape = fullApplicationSchema.shape[field];
    if (!shape) return;

    const result = shape.safeParse(value);
    dispatch({
      type: "SET_ERRORS",
      errors: {
        ...state.errors,
        [field]: result.success
          ? []
          : result.error.issues.map((i) => i.message),
      },
    });
  };

  // 경력: 상태를 바꾸고, 제출 이후에만 경력 전체를 재검증한다.
  // (항목 내부 교차 규칙 current↔endDate 때문에 필드 단위가 아니라 전체 재검증)
  const runExperienceAction = (action: Action) => {
    const nextExperiences = experiencesReducer(state.experiences, action);
    dispatch(action);

    if (state.hasSubmitted) {
      dispatch({
        type: "SET_EXPERIENCE_ERRORS",
        experienceErrors: validateExperiences(nextExperiences),
      });
    }
  };

  const validateForm = () => {
    const result = fullApplicationSchema.safeParse(state);

    // 이후부터 실시간 검증(reValidate)이 켜지도록 제출 시도를 기록
    dispatch({ type: "MARK_SUBMITTED" });

    dispatch({
      type: "SET_EXPERIENCE_ERRORS",
      experienceErrors: validateExperiences(state.experiences),
    });

    if (result.success) {
      dispatch({ type: "SET_ERRORS", errors: {} });
      return true;
    }

    // 1단 필드만 수집
    // (issue.path[0]은 string | number | symbol 이라 keyof 인덱싱은 symbol 에러를 유발)
    const errors: Record<string, string[]> = {};
    result.error.issues.forEach((issue) => {
      const key = issue.path[0];
      // 경력은 위에서 별도 처리하므로 제외
      if (typeof key !== "string" || key === "experiences") return;

      (errors[key] ??= []).push(issue.message);
    });

    dispatch({ type: "SET_ERRORS", errors });
    return false;
  };

  return (
    <ApplyFormContext.Provider
      value={{ state, handleChange, runExperienceAction, validateForm }}
    >
      {children}
    </ApplyFormContext.Provider>
  );
};

export const useApplyFormState = () => {
  const context = useContext(ApplyFormContext);
  if (!context) {
    throw new Error("useApplyFormState must be used within a Provider");
  }
  return context;
};
