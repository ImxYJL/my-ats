"use client";

import {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useCallback,
} from "react";
import { ApplicationFormValues, FormState, Action } from "@/types/apply";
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
  validateForm: () => boolean;
} | null>(null);

export const ApplyFormStateProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = useCallback(
    <K extends keyof ApplicationFormValues>(
      field: K,
      value: ApplicationFormValues[K]
    ) => {
      dispatch({ type: "UPDATE", field, value });

      // 유효성 검사 (필드 단위)
      const shape = fullApplicationSchema.shape[field];
      if (shape) {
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
      }
    },
    [state.errors]
  );

  const validateForm = () => {
    const result = fullApplicationSchema.safeParse(state);
    if (result.success) {
      dispatch({ type: "SET_ERRORS", errors: {} });
      return true;
    }

    // string 키로만 인덱싱하는 Record에 모은 뒤 FieldErrors로 넘긴다.
    // (issue.path[0]은 string | number | symbol 이라 keyof 인덱싱은 symbol 에러를 유발)
    const errors: Record<string, string[]> = {};
    result.error.issues.forEach((issue) => {
      const key = issue.path[0];
      if (typeof key !== "string") return;

      (errors[key] ??= []).push(issue.message);
    });

    dispatch({ type: "SET_ERRORS", errors });
    return false;
  };

  return (
    <ApplyFormContext.Provider
      value={{ state, dispatch, handleChange, validateForm }}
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
