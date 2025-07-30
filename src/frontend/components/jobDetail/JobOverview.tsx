import { Briefcase, Building, Clock, MapPin, User, Users } from "lucide-react";
import { Button } from "../common";
import { Job } from "@/types/jobs";
import {
  DEPARTMENT_LABELS,
  LOCATIONS_LABELS,
  POSITIONS_LABELS,
} from "@/constants/jobs";
import { getExperienceLabel } from "../jobs/JobItem";
import { JobDetail } from "@/types/jobDetail";
import useApplyNavigation from "@/frontend/hooks/useApplyNavigation";

interface JobOverviewProps {
  jobDetail: JobDetail;
}

export const JobOverview = ({ jobDetail }: JobOverviewProps) => {
   const { goToApplyPage } = useApplyNavigation();
   
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        {POSITIONS_LABELS[jobDetail.position]}
      </h3>

      <ul className="space-y-2 text-gray-700 mb-6">
        <li className="flex items-center gap-2">
          <Briefcase size={16} /> {DEPARTMENT_LABELS[jobDetail.department]}
        </li>
        <li className="flex items-center gap-2">
          <MapPin size={16} /> {LOCATIONS_LABELS[jobDetail.location]}
        </li>
        <li className="flex items-center gap-2">
          <User size={16} /> 경력 {getExperienceLabel(jobDetail.experience)}
        </li>
        <li className="flex items-center gap-2">
          <Clock size={16} /> 마감: {jobDetail.deadline}
        </li>
      </ul>

      <Button
        styleType="primary"
        onClick={() => goToApplyPage(jobDetail.id)}
        className="w-full bg-[--primary] hover:bg-[--primary-hover] text-[--primary-foreground] h-12 text-base font-semibold"
      >
        지원하기
      </Button>
    </div>
  );
};

export default JobOverview;
