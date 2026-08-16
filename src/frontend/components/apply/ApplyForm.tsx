"use client";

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
import { useRouter } from "next/navigation";

const ApplyForm = () => {
  const router = useRouter();
  const { state, validateForm } = useApplyFormState();

  const isFormValid = fullApplicationSchema.safeParse(state).success;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 검증 로직은 프로바이더의 validateForm으로 일원화
    if (validateForm()) {
      router.push("/apply-success");
      return;
    }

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
