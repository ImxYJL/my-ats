import { useGetJobs } from "@/frontend/queries/jobs/useGetJobs";
import Header from "./Header";
import JobsList from "./JobsList";
import { useJobSearchFilters } from "@/frontend/hooks/jobs/useJobSearchFilter";
import JobSearchFilter from "./JobSearchFilter";

const Content = () => {
  const { data: jobs = [], isLoading } = useGetJobs();

  const {
    filteredJobs,
    searchTerm,
    setSearchTerm,
    department,
    setDepartment,
    location,
    setLocation,
    position,
    setPosition,
    employmentType,
    setEmploymentType,
    resetFilters,
  } = useJobSearchFilters(jobs);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <JobSearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          department={department}
          setDepartment={setDepartment}
          location={location}
          setLocation={setLocation}
          position={position}
          setPosition={setPosition}
          employmentType={employmentType}
          setEmploymentType={setEmploymentType}
          resetFilters={resetFilters}
        />
        <JobsList filteredJobs={filteredJobs} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default Content;
