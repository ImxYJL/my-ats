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
  FieldErrors,
} from "@/types/apply";
import { fullApplicationSchema } from "@/libs/zod/applyForm";

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  portfolioUrl: "",
  resumeFiles: [],
  experiences: [
    {
      id: "1",
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    },
  ],
  coverLetter: "",
  referralSource: "",
  agreedToTerms: false,
  agreedToPrivacy: false,
  errors: {},
};

function reducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case "UPDATE":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "ADD_EXPERIENCE":
      return {
        ...state,
        experiences: [
          ...state.experiences,
          {
            id: crypto.randomUUID(),
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            current: false,
            description: "",
          },
        ],
      };
    case "REMOVE_EXPERIENCE":
      return {
        ...state,
        experiences: state.experiences.filter((exp) => exp.id !== action.id),
      };
    case "UPDATE_EXPERIENCE":
      return {
        ...state,
        experiences: state.experiences.map((exp) =>
          exp.id === action.id ? { ...exp, [action.key]: action.value } : exp
        ),
      };
    case "SET_ERRORS":
      return {
        ...state,
        errors: action.errors,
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

    const errors: FieldErrors = {};
    result.error.issues.forEach((issue) => {
      const key = issue.path[0] as keyof FieldErrors;

      if (!errors[key]) errors[key] = [];
      errors[key]!.push(issue.message);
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
