import { z } from "zod";

import { fullApplicationSchema, stateSchema } from "@/libs/zod/applyForm";

export type ApplicationFormValues = z.infer<typeof fullApplicationSchema>;
export type FieldErrors = {
  [K in keyof ApplicationFormValues]?: string[];
};

export type ExperienceField = keyof ApplicationFormValues["experiences"][number];
// 항목 하나의 필드별 에러
export type ExperienceItemErrors = Partial<Record<ExperienceField, string[]>>;
// 경력 전체: 항목 id → 필드별 에러 (인덱스가 아니라 id로 키잉해 추가/삭제에 안 꼬임)
export type ExperienceErrors = Record<string, ExperienceItemErrors>;

export type FormState = z.infer<typeof stateSchema> & {
  errors: FieldErrors;
  experienceErrors: ExperienceErrors;
  // 한 번 제출을 시도했는지 판단
  hasSubmitted: boolean;
};

export type UpdateAction<K extends keyof FormState> = {
  type: "UPDATE";
  field: K;
  value: FormState[K];
};

export type AddExperienceAction = {
  type: "ADD_EXPERIENCE";
};

export type RemoveExperienceAction = {
  type: "REMOVE_EXPERIENCE";
  id: string;
};

export type UpdateExperienceAction = {
  type: "UPDATE_EXPERIENCE";
  id: string;
  key: keyof ApplicationFormValues["experiences"][number];
  value: ApplicationFormValues["experiences"][number][keyof ApplicationFormValues["experiences"][number]];
};

export type SetErrorsAction = {
  type: "SET_ERRORS";
  errors: FieldErrors;
};

export type SetExperienceErrorsAction = {
  type: "SET_EXPERIENCE_ERRORS";
  experienceErrors: ExperienceErrors;
};

// 방금 바꾼 경력 필드 에러 중 하나만 갱신 
export type SetExperienceFieldErrorAction = {
  type: "SET_EXPERIENCE_FIELD_ERROR";
  id: string;
  field: ExperienceField;
  messages: string[];
};

export type MarkSubmittedAction = {
  type: "MARK_SUBMITTED";
};

export type Action =
  | UpdateAction<keyof FormState>
  | AddExperienceAction
  | RemoveExperienceAction
  | UpdateExperienceAction
  | SetErrorsAction
  | SetExperienceErrorsAction
  | SetExperienceFieldErrorAction
  | MarkSubmittedAction;
