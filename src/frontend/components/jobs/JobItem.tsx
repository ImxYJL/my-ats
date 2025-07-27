import { Job } from "@/types/jobs";
import Button from "../common/Button";
import Badge from "../common/Badge";
import {
  DEPARTMENT_LABELS,
  LOCATIONS_LABELS,
  POSITIONS_LABELS,
} from "@/constants/jobs";

interface JobItemProps {
  job: Job;
}

const getExperienceLabel = (year: number) => {
  if (year === 0) return "신입";
  return `${year}년 이상`;
};

const JobItem = ({ job }: JobItemProps) => {
  return (
    <li className="bg-white dark:bg-zinc-900 p-6 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-primary-900 mb-2">
            {POSITIONS_LABELS[job.position]}
          </h3>
          <p className="text-primary-800 mb-3">{job.description}</p>

          <ul className="flex items-center gap-6 text-sm text-primary-700 mb-3">
            <li>{DEPARTMENT_LABELS[job.department]}</li>
            <li>{LOCATIONS_LABELS[job.location]}</li>
            <li>{getExperienceLabel(job.experience)}</li>
          </ul>

          <div className="flex gap-2 flex-wrap">
            {job.skillsets?.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>

        <div className="text-right ml-6">
          <div className="text-sm text-primary-700 mb-3">
            {job.deadline}까지
          </div>
          <Button styleType="primary" className="px-4 py-2 text-sm rounded-md">
            지원하기
          </Button>
        </div>
      </div>
    </li>
  );
};

export default JobItem;
