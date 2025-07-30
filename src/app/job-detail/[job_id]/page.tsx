import { PageProps } from "@/app/apply/[job_id]/page";
import { Content } from "@/frontend/components/jobDetail";

const JobDetailPage = async (props: PageProps) => {
  const jobId = Number(props.params.job_id);

  return <Content jobId={jobId} />;
};

export default JobDetailPage;
