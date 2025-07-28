"use client";

import Header from "./Header";
import JobsList from "./JobsList";

const Content = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <JobsList />
      </main>
    </div>
  );
};

export default Content;
