import { Content } from "@/frontend/components/apply";

const ApplyPage = async ({ params }: { params: { job_id: string } }) => {
  const jobId = Number(params.job_id);
  return <Content jobId={jobId} />;
};

export default ApplyPage;
