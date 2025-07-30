import { Content } from "@/frontend/components/apply";

interface ApplyPageProps {
  params: {
    job_id: string;
  };
}

const ApplyPage = async ({ params }: ApplyPageProps) => {
  const { job_id: jobId } = params;

  return <Content jobId={Number(jobId)} />;
};

export default ApplyPage;
