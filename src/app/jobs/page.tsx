"use client";

import { Content } from "@/frontend/components/jobs";

import startMockWorker from "@/libs/msw/startMockWorker";

startMockWorker();

const JobsPage = () => {
  return <Content />;
};

export default JobsPage;
