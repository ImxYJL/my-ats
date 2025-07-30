import { Content } from "@/frontend/components/apply";

 type ApplyPageParams = {
  params: {
    job_id: string;
  };
};

const ApplyPage = async (props: ApplyPageParams) => {
  const jobId = Number(props.params.job_id);
  return <Content jobId={jobId} />;
};

export default ApplyPage;
