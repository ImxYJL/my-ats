import { Content } from "@/frontend/components/jobDetail";

const JobDetailPage = async ({ params }: { params: { job_id: string } }) => {
  const { job_id: jobId } = params;

  return <Content jobId={Number(jobId)} />;
};

export default JobDetailPage;
