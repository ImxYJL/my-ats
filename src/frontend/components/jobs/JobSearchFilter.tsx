"use client";

import { Search } from "lucide-react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";
import {
  DEPARTMENTS,
  LOCATIONS,
  POSITIONS,
  EMPLOYMENT_TYPES,
} from "@/constants/jobs";

interface Props {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  department: string;
  setDepartment: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
  position: string;
  setPosition: (v: string) => void;
  employmentType: string;
  setEmploymentType: (v: string) => void;
  resetFilters: () => void;
}

const JobSearchFilter = ({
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
}: Props) => {
  const departments = [{ value: "", label: "전체" }, ...DEPARTMENTS];
  const locations = [{ value: "", label: "전체" }, ...LOCATIONS];
  const positions = [{ value: "", label: "전체" }, ...POSITIONS];
  const employmentTypes = [{ value: "", label: "전체" }, ...EMPLOYMENT_TYPES];

  return (
    <div className="bg-white rounded-lg p-6 mb-6">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="포지션명, 기술스택으로 검색"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 border border-gray-300 hover:border-gray-400 focus:outline-none focus:border-[var(--primary)] focus:ring-[var(--primary)] focus:ring-0.5"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Select
            id="department"
            value={department}
            onChange={setDepartment}
            options={departments}
            placeholder="부서"
            className="flex-1"
          />
          <Select
            id="location"
            value={location}
            onChange={setLocation}
            options={locations}
            placeholder="근무지"
            className="flex-1"
          />
          <Select
            id="position"
            value={position}
            onChange={setPosition}
            options={positions}
            placeholder="포지션"
            className="flex-1"
          />
          <Select
            id="employmentType"
            value={employmentType}
            onChange={setEmploymentType}
            options={employmentTypes}
            placeholder="고용 형태"
            className="flex-1"
          />
          <Button
            styleType="custom"
            onClick={resetFilters}
            className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-100 transition-colors"
          >
            초기화
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobSearchFilter;
