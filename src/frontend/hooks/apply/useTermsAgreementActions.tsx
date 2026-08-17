import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";

export const useTermsAgreementActions = () => {
  const { handleChange } = useApplyFormState();

  const setAgreedToTerms = (checked: boolean) => {
    handleChange("agreedToTerms", checked);
  };

  const setAgreedToPrivacy = (checked: boolean) => {
    handleChange("agreedToPrivacy", checked);
  };

  return {
    setAgreedToTerms,
    setAgreedToPrivacy,
  };
};
