import { POSITIONS_LABELS } from "@/constants/jobs";
import { Badge, Button, LoadingContent } from "../common";
import JobDescription from "./JobDescription";
import HiringProcess from "./HiringProcess";
import { Share2 } from "lucide-react";
import { useGetJobDetail } from "@/frontend/queries/jobDetail/useGetJobDetail";
import type { JobDetail as JobDetailType } from "@/types/jobDetail";
import useApplyNavigation from "@/frontend/hooks/useApplyNavigation";

interface JobTitleProps {
  jobDetail: JobDetailType;
}

const JobTitle = ({ jobDetail }: JobTitleProps) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        {POSITIONS_LABELS[jobDetail.position]}
      </h1>
      <div className="flex flex-wrap gap-2 mb-4">
        {jobDetail.skillsets.map((tag) => (
          <Badge key={tag} className="text-sm">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
};

const ShareButton = () => {
  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "이 채용 공고를 확인해보세요!",
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch((err) => {
        console.error("공유 실패:", err);
      });
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert("링크가 복사되었습니다!");
    }
  };

  return (
    <div className="flex justify-center mt-12 mb-8">
      <Button
        onClick={handleShare}
        className="flex items-center gap-2 bg-[--primary] hover:bg-[--primary-hover] text-[--primary-foreground] px-4 py-2 rounded-md text-sm font-medium"
      >
        <Share2 size={16} />
        링크 공유하기
      </Button>
    </div>
  );
};

interface JobDetailProps {
  jobId: number;
}

const JobDetail = ({ jobId }: JobDetailProps) => {
  const { data: jobDetail, isLoading } = useGetJobDetail(jobId);
  const { goToApplyPage } = useApplyNavigation();

  if (isLoading) return <LoadingContent height="100vh" />;
  if (!jobDetail) return null;

  return (
    <>
      <JobTitle jobDetail={jobDetail} />
      <JobDescription content={jobDetail.detail} />
      <HiringProcess steps={jobDetail.steps} />
      <ShareButton />

      {/* 모바일 전용 하단 고정 버튼 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50">
        <Button
          onClick={() => goToApplyPage(jobId)}
          styleType="primary"
          className="w-full bg-[--primary] hover:bg-[--primary-hover] text-[--primary-foreground] h-12 text-base font-semibold"
        >
          지원하기
        </Button>
      </div>
    </>
  );
};

export default JobDetail;
