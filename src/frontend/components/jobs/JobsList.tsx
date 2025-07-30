import JobItem from "./JobItem";
import { LoadingContent } from "../common";
import { Job } from "@/types/jobs";

const EmptyJobList = () => {
  return (
    <div className="text-center py-12">
      <p className="text-primary-600 text-lg">
        검색 조건에 맞는 포지션이 없습니다.
      </p>
      <p className="text-primary-500 mt-2">다른 키워드로 검색해보세요.</p>
    </div>
  );
};

interface JobsListProps {
  isLoading: boolean;
  filteredJobs: Job[];
}

const JobsList = ({ isLoading, filteredJobs: jobs }: JobsListProps) => {
  if (isLoading) {
    return <LoadingContent height="300px" />;
  }
  if (!jobs) return null;

  return (
    <section className="space-y-6">
      {jobs.length > 0 ? (
        <>
          <p className="text-muted-foreground text-lg">
            현재{" "}
            <span className="text-[color:var(--primary)] font-semibold">
              {jobs.length}
            </span>
            개의 포지션을 모집 중이에요
          </p>
          <ul className="space-y-4">
            {jobs.map((job) => (
              <JobItem key={job.id} job={job} />
            ))}
          </ul>
        </>
      ) : (
        <EmptyJobList />
      )}
    </section>
  );
};

export default JobsList;
