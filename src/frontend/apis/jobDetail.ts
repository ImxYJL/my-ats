import axios from "@/libs/axios/axios";
import { ENDPOINT } from "./endpoints";
import { JobDetail } from "@/types/jobDetail";

export const getJobDetailApi = async (jobId: number) => {
  const { data } = await axios.get<JobDetail>(ENDPOINT.getJobDetail(jobId));

  return data;
};
