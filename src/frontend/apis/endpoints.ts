export const ENDPOINT = {
  getJobs: "/jobs",
  getJobDetail: (jobId: number) => `/job-detail/${jobId}`,
} as const;
