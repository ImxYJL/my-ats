import { Content } from "@/frontend/components/apply";

interface ApplyPageProps {
  params: Record<string, string>;
}

const ApplyPage = async ({ params }: ApplyPageProps) => {
  const jobId = Number(params.job_id);

  return <Content jobId={jobId} />;
};

export default ApplyPage;
