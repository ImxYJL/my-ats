"use client";

import { FieldErrors } from "@/types/apply";
import { Button } from "../common";
import {
  AdditionalQuestionCard,
  BasicInfoCard,
  CoverLetterCard,
  ExperienceCard,
  TermsAgreementCard,
} from "./cards";
import ResumeUploadCard from "./cards/ResumeUploadCard";
import { useApplyFormState } from "@/frontend/providers/ApplyFormStateProvider";
import { fullApplicationSchema } from "@/libs/zod/applyForm";

const ApplyForm = () => {
  const { state, dispatch } = useApplyFormState();

  const result = fullApplicationSchema.safeParse(state);

  if (!result.success) {
    // ✅ 1. 에러 배열 접근: result.error.issues
    console.log("🛑 유효성 검사 실패:");
    console.table(
      result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }))
    );
  }

  const isFormValid = fullApplicationSchema.safeParse(state).success;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = fullApplicationSchema.safeParse(state);

    if (result.success) {
      console.log("제출 데이터:", result.data);
      dispatch({ type: "SET_ERRORS", errors: {} });
      return;
    }
    const errors: FieldErrors = {};
    result.error.issues.forEach((issue) => {
      const key = issue.path[0] as keyof FieldErrors;
      if (!errors[key]) errors[key] = [];
      errors[key]?.push(issue.message);
    });

    dispatch({ type: "SET_ERRORS", errors });
    alert("입력하지 않은 필수 항목이 있습니다.");
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <BasicInfoCard />
      <ResumeUploadCard />
      <ExperienceCard />
      <CoverLetterCard />
      <AdditionalQuestionCard />
      <TermsAgreementCard />

      <div className="flex justify-center pt-6">
        <Button
          type="submit"
          disabled={!isFormValid}
          className="w-full md:w-auto px-12 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold"
        >
          지원서 제출하기
        </Button>
      </div>
    </form>
  );
};

export default ApplyForm;
