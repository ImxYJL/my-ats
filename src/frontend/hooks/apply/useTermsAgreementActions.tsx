import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";

export const useTermsAgreementActions = () => {
  const { dispatch } = useApplyFormState();

  const setAgreedToTerms = (checked: boolean) => {
    dispatch({
      type: "UPDATE",
      field: "agreedToTerms",
      value: checked,
    });
  };

  const setAgreedToPrivacy = (checked: boolean) => {
    dispatch({
      type: "UPDATE",
      field: "agreedToPrivacy",
      value: checked,
    });
  };

  return {
    setAgreedToTerms,
    setAgreedToPrivacy,
  };
};
