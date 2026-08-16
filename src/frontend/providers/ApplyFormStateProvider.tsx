"use client";

import {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useCallback,
} from "react";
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

// 경력 배열 특화 로직: 폼 공통 상태와 추상화 레벨을 분리한다.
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
    // 폼 공통: 단순 필드 업데이트 / 에러 세팅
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
    case "SET_EXPERIENCE_ERRORS":
      return {
        ...state,
        experienceErrors: action.experienceErrors,
      };
    case "SET_EXPERIENCE_FIELD_ERROR":
      return {
        ...state,
        experienceErrors: {
          ...state.experienceErrors,
          [action.id]: {
            ...state.experienceErrors[action.id],
            [action.field]: action.messages,
          },
        },
      };
    case "MARK_SUBMITTED":
      return {
        ...state,
        hasSubmitted: true,
      };
    // 경력 배열: 특화 리듀서에 위임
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
  dispatch: React.Dispatch<Action>;
  handleChange: <K extends keyof ApplicationFormValues>(
    field: K,
    value: ApplicationFormValues[K]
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

  // 필드 단위 검증 + 에러 세팅. 통로마다 복붙하지 않도록 한 곳에 둔다.
  const setFieldErrors = useCallback(
    <K extends keyof ApplicationFormValues>(
      field: K,
      value: ApplicationFormValues[K]
    ) => {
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
    },
    [state.errors]
  );

  // 평평한 필드: 상태 변경 + 검증
  // 제출을 한 번 한 뒤에만 실시간 검증(reValidate), 그 전엔 조용히 값만 반영
  const handleChange = useCallback(
    <K extends keyof ApplicationFormValues>(
      field: K,
      value: ApplicationFormValues[K]
    ) => {
      dispatch({ type: "UPDATE", field, value });
      if (state.hasSubmitted) setFieldErrors(field, value);
    },
    [setFieldErrors, state.hasSubmitted]
  );

  // 경력: 일반 필드와 마찬가지로 상태 변경 후 검증까지 태운다.
  // 단, 입력 중에는 '방금 바꾼 필드'의 에러만 갱신해 항목 전체가 빨개지지 않게 한다.
  // (제출 시 validateForm이 전체를 한 번에 노출)
  const runExperienceAction = useCallback(
    (action: Action) => {
      const nextExperiences = experiencesReducer(state.experiences, action);
      dispatch(action);

      if (state.hasSubmitted && action.type === "UPDATE_EXPERIENCE") {
        const itemErrors = validateExperiences(nextExperiences)[action.id];
        dispatch({
          type: "SET_EXPERIENCE_FIELD_ERROR",
          id: action.id,
          field: action.key,
          messages: itemErrors?.[action.key] ?? [],
        });
      }
    },
    [state.experiences, state.hasSubmitted]
  );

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

    // 평평한 필드만 수집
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
      value={{ state, dispatch, handleChange, runExperienceAction, validateForm }}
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
