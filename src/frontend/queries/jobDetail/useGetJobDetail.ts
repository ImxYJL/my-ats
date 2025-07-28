import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "../queryKeys";
import { getJobDetailApi } from "@/frontend/apis/jobDetail";

export const useGetJobDetail = (jobId: number) => {
  return useQuery({
    queryKey: [QUERY_KEY.getJobDetail, jobId],
    queryFn: () => getJobDetailApi(jobId),
    staleTime: 60 * 60 * 1000, // 1시간
  });
};
