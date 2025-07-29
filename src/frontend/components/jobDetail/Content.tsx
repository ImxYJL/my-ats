"use client";

import startMockWorker from "@/libs/msw/startMockWorker";
import { Header, Loader } from "../common";
import JobDetail from "./JobDetail";
import JobOverview from "./JobOverview";
import { useGetJobDetail } from "@/frontend/queries/jobDetail/useGetJobDetail";

interface ContentProps {
  jobId: number;
}

startMockWorker();

const Content = ({ jobId }: ContentProps) => {
  const { data: jobDetail, isLoading } = useGetJobDetail(jobId);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 px-4 py-12">
        {/* 메인 콘텐츠 (흰 배경 안) */}
        <main className="flex-1 bg-white p-6 rounded-lg">
          <JobDetail jobId={jobId} />
        </main>

        {/* 사이드 오버뷰 (흰 배경 밖, 고정 아님) */}
        {jobDetail && (
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <JobOverview jobDetail={jobDetail} />
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default Content;
