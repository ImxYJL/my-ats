import { Content } from "@/frontend/components/jobDetail";

interface JobDetailPageProps {
  params: {
    job_id: string;
  };
}

const JobDetailPage = async ({ params }: JobDetailPageProps) => {
  const { job_id: jobId } = params;

  return <Content jobId={Number(jobId)} />;
};

export default JobDetailPage;
