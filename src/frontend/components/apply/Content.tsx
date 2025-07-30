"use client";

import { JobDetail } from "@/types/jobDetail";
import { Header } from "../common";
import { useGetJobDetail } from "@/frontend/queries/jobDetail/useGetJobDetail";
import startMockWorker from "@/libs/msw/startMockWorker";
import ApplyForm from "./ApplyForm";
import { ApplyFormStateProvider } from "@/frontend/providers/ApplyFormStateProvider";
import { DEPARTMENT_LABELS, POSITIONS_LABELS } from "@/constants/jobs";

interface ApplyTitleProps {
  jobDetail: JobDetail;
}

const ApplyTitle = ({ jobDetail }: ApplyTitleProps) => {
  return (
    <>
      <h1 className="text-xl font-semibold text-gray-900">지원서 작성</h1>
      <p className="text-sm text-gray-600">
        {POSITIONS_LABELS[jobDetail.position]} • 
        {DEPARTMENT_LABELS[jobDetail.department]}
      </p>
    </>
  );
};

interface ContentProps {
  jobId: number;
}

startMockWorker();

const Content = ({ jobId }: ContentProps) => {
  const { data: jobDetail } = useGetJobDetail(jobId);

  if (!jobDetail) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header>
        <ApplyTitle jobDetail={jobDetail} />
      </Header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <ApplyFormStateProvider>
          <ApplyForm />
        </ApplyFormStateProvider>
      </div>
    </div>
  );
};

export default Content;
