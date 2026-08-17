import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";

export const useResumeActions = () => {
  const { state, handleChange } = useApplyFormState();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleChange("resumeFiles", [...state.resumeFiles, ...Array.from(files)]);
    }
  };

  const removeFile = (index: number) => {
    handleChange(
      "resumeFiles",
      state.resumeFiles.filter((_, i) => i !== index)
    );
  };

  return {
    handleFileUpload,
    removeFile,
  };
};
