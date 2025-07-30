import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { ApplicationFormValues } from "@/types/apply";

type ExperienceField = keyof ApplicationFormValues["experiences"][number];

export const useExperienceActions = () => {
  const { dispatch } = useApplyFormState();

  const addExperience = () => {
    dispatch({ type: "ADD_EXPERIENCE" });
  };

  const removeExperience = (id: string) => {
    dispatch({ type: "REMOVE_EXPERIENCE", id });
  };

  const updateExperience = (
    id: string,
    key: ExperienceField,
    value: ApplicationFormValues["experiences"][number][ExperienceField]
  ) => {
    dispatch({ type: "UPDATE_EXPERIENCE", id, key, value });
  };

  return {
    addExperience,
    removeExperience,
    updateExperience,
  };
};
