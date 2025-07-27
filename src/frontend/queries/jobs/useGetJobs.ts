import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "../queryKeys";
import { getJobsApi } from "@/frontend/apis/jobs";

export const useGetJobs = () => {
  return useQuery({
    queryKey: [QUERY_KEY.getJobs],
    queryFn: getJobsApi,
    staleTime: 1000 * 60,
  });
};
