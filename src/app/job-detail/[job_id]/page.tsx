import { Content } from "@/frontend/components/jobDetail";

type JobDetailPageParams = Promise<{ job_id: string }>;

const JobDetailPage = async ({ params }: { params: JobDetailPageParams }) => {
  const { job_id } = await params;
  const jobId = Number(job_id);

  return <Content jobId={jobId} />;
};

export default JobDetailPage;
