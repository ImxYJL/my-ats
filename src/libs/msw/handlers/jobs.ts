import { ENDPOINT } from "@/frontend/apis/endpoints";
import { http, HttpResponse } from "msw";
import { MOCKED_JOBS } from "../mocks/jobs";

const BASE_URL = '/api';

export const getJobs = () =>
  http.get(`${BASE_URL}${ENDPOINT.getJobs}`, () => {
    return HttpResponse.json(MOCKED_JOBS);
  });

const jobsHandler = [getJobs()];

export default jobsHandler;
