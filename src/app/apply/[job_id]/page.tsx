import { Content } from "@/frontend/components/apply";

export type PageProps = {
  params: {
    job_id: string;
  };
};

const ApplyPage = async (props: PageProps) => {
  const jobId = Number(props.params.job_id);
  return <Content jobId={jobId} />;
};

export default ApplyPage;
