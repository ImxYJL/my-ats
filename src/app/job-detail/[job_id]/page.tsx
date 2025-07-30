import { Content } from "@/frontend/components/jobDetail";

type JobDetailPageParams = {
  params: {
    job_id: string;
  };
};

const JobDetailPage = async (props: JobDetailPageParams) => {
  const jobId = Number(props.params.job_id);

  return <Content jobId={jobId} />;
};

export default JobDetailPage;
