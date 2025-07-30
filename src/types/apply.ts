import { z } from "zod";

import { fullApplicationSchema, stateSchema } from "@/libs/zod/applyForm";

export type ApplicationFormValues = z.infer<typeof fullApplicationSchema>;
export type FieldErrors = {
  [K in keyof ApplicationFormValues]?: string[];
};

export type FormState = z.infer<typeof stateSchema> & {
  errors: FieldErrors;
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

export type Action =
  | UpdateAction<keyof FormState>
  | AddExperienceAction
  | RemoveExperienceAction
  | UpdateExperienceAction
  | SetErrorsAction;
