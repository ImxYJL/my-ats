import { Content } from "@/frontend/components/apply";

export type PageParams = Promise<{ job_id: string }>;

const ApplyPage = async ({ params }: { params: PageParams }) => {
  const { job_id } = await params;
  const jobId = Number(job_id);

  return <Content jobId={jobId} />;
};
export default ApplyPage;
