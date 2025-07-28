"use client";

import { Job } from "@/types/jobs";
import { useRouter } from "next/navigation";
import Button from "../common/Button";
import Badge from "../common/Badge";
import {
  DEPARTMENT_LABELS,
  LOCATIONS_LABELS,
  POSITIONS_LABELS,
} from "@/constants/jobs";
import { Clock } from "lucide-react";

interface JobItemProps {
  job: Job;
}

export const getExperienceLabel = (year: number) => {
  if (year === 0) return "신입";
  return `${year}년 이상`;
};

const JobItem = ({ job }: JobItemProps) => {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/job-detail/${job.id}`);
  };

  const handleApplyClick = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    router.push(`/apply/${job.id}`);
  };

  return (
    <li
      onClick={handleCardClick}
      className="bg-white dark:bg-zinc-900 p-6 rounded-lg cursor-pointer transition-colors shadow-sm hover:shadow-md hover:bg-[--primary-hover]/10"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        {/* 좌측 영역 */}
        <div className="flex-1 w-full">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-2">
            <h3 className="text-xl font-semibold text-primary-900">
              {POSITIONS_LABELS[job.position]}
            </h3>
          </div>

          <p className="text-primary-800 mb-3">{job.description}</p>

          <ul className="flex flex-wrap items-center gap-4 text-sm text-primary-700 mb-3">
            <li>{DEPARTMENT_LABELS[job.department]}</li>
            <li>{LOCATIONS_LABELS[job.location]}</li>
            <li>{getExperienceLabel(job.experience)}</li>

            {/* 마감일 - 모바일에서는 info에서 노출 */}
            <li className="flex items-center gap-1 text-primary-600 lg:hidden">
              <Clock size={14} />
              <span className="text-sm">{job.deadline}까지</span>
            </li>
          </ul>

          <div className="flex gap-2 flex-wrap">
            {job.skillsets?.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>

        {/* 우측 버튼 + 마감일 (큰 화면 전용) */}
        <div className="hidden lg:flex flex-col items-end gap-2">
          <div className="flex items-center gap-1 text-sm text-primary-700">
            <Clock size={16} />
            <span>{job.deadline}까지</span>
          </div>
          <Button
            styleType="primary"
            className="px-4 py-2 text-sm rounded-md text-white bg-[--primary] hover:bg-[--primary-hover]"
            onClick={handleApplyClick}
          >
            지원하기
          </Button>
        </div>
      </div>
    </li>
  );
};

export default JobItem;
