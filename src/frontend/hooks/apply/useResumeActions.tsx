import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";

export const useResumeActions = () => {
  const { state, dispatch } = useApplyFormState();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      dispatch({
        type: "UPDATE",
        field: "resumeFiles",
        value: [...state.resumeFiles, ...newFiles],
      });
    }
  };

  const removeFile = (index: number) => {
    dispatch({
      type: "UPDATE",
      field: "resumeFiles",
      value: state.resumeFiles.filter((_, i) => i !== index),
    });
  };

  return {
    handleFileUpload,
    removeFile,
  };
};
