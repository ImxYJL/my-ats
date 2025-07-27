import { Job } from "@/types/jobs";
import JobItem from "./JobItem";

interface JobsListProps {
  filteredJobs: Job[];
}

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

const JobsList = ({ filteredJobs }: JobsListProps) => {
  const hasJobs = filteredJobs.length > 0;

  return (
    <section className="space-y-6" aria-label="채용 공고 목록">
      {hasJobs ? (
        <>
          <p className="text-muted-foreground text-sm">
            현재{" "}
            <span className="text-[color:var(--primary)] font-semibold">
              {filteredJobs.length}
            </span>
            개의 포지션을 모집 중이에요
          </p>
          <ul className="space-y-4">
            {filteredJobs.map((job) => (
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
