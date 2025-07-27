import axios from "@/libs/axios/axios";
import { ENDPOINT } from "./endpoints";
import { Job } from "@/types/jobs";

export const getJobsApi = async () => {
  const { data } = await axios.get<Job[]>(ENDPOINT.getJobs);

  return data;
};
