import {
  DEPARTMENT_LABELS,
  LOCATIONS_LABELS,
  POSITIONS_LABELS,
} from "@/constants/jobs";
import { Job } from "@/types/jobs";
import { useState, useMemo } from "react";

export const useJobSearchFilters = (jobs: Job[]) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [position, setPosition] = useState("");
  const [employmentType, setEmploymentType] = useState("");

  const resetFilters = () => {
    setSearchTerm("");
    setDepartment("");
    setLocation("");
    setPosition("");
    setEmploymentType("");
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        !searchTerm ||
        job.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        POSITIONS_LABELS[job.position]?.includes(searchTerm) ||
        DEPARTMENT_LABELS[job.department]?.includes(searchTerm) ||
        LOCATIONS_LABELS[job.location]?.includes(searchTerm) ||
        job.skillsets?.some((skill: string) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesDepartment = !department || job.department === department;
      const matchesLocation = !location || job.location === location;
      const matchesPosition = !position || job.position === position;
      const matchesEmploymentType =
        !employmentType || job.employmentType === employmentType;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesLocation &&
        matchesPosition &&
        matchesEmploymentType
      );
    });
  }, [jobs, searchTerm, department, location, position, employmentType]);

  return {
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
  };
};
