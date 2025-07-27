"use client";

import { useGetJobs } from "@/frontend/queries/jobs/useGetJobs";
import Header from "./Header";
import JobsList from "./JobsList";

const Content = () => {
  const { data: jobs } = useGetJobs();

  if (!jobs) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <JobsList filteredJobs={jobs} />
      </main>
    </div>
  );
};

export default Content;
