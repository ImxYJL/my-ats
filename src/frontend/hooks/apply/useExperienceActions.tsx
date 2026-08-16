import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { ApplicationFormValues } from "@/types/apply";

type ExperienceField = keyof ApplicationFormValues["experiences"][number];

export const useExperienceActions = () => {
  const { runExperienceAction } = useApplyFormState();

  const addExperience = () => {
    runExperienceAction({ type: "ADD_EXPERIENCE" });
  };

  const removeExperience = (id: string) => {
    runExperienceAction({ type: "REMOVE_EXPERIENCE", id });
  };

  const updateExperience = (
    id: string,
    key: ExperienceField,
    value: ApplicationFormValues["experiences"][number][ExperienceField]
  ) => {
    runExperienceAction({ type: "UPDATE_EXPERIENCE", id, key, value });
  };

  return {
    addExperience,
    removeExperience,
    updateExperience,
  };
};
