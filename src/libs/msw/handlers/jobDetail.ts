import { http, HttpResponse } from "msw";
import { MOCKED_JOB_DETAILS } from "../mocks/jobDetail";

const BASE_URL = "/api";

export const getJobDetail = () =>
  http.get(`${BASE_URL}/job-detail/:job_id`, ({ params }) => {
    const { job_id } = params;
    const job = MOCKED_JOB_DETAILS.find((j) => j.id === Number(job_id));

    if (!job) {
      return HttpResponse.json({ message: "Not found" }, { status: 404 });
    }
    return HttpResponse.json(job);
  });

const jobDetailHandler = [getJobDetail()];

export default jobDetailHandler;
