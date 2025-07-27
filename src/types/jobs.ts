import { DEPARTMENTS, EMPLOYMENT_TYPES, LOCATIONS, POSITIONS } from "@/constants/jobs";
import { ValueOf } from "./utils";

export type DepartmentValue = ValueOf<typeof DEPARTMENTS>;
export type LocationValue = ValueOf<typeof LOCATIONS>;     
export type PositionValue = ValueOf<typeof POSITIONS>;  
export type EmploymentTypesValue = ValueOf<typeof EMPLOYMENT_TYPES>;

export interface Job{
  id: number;
  position: PositionValue;
  location: LocationValue;
  department: DepartmentValue;
  skillsets: string[];
  description: string;
  deadline: string;
  employmentType: EmploymentTypesValue;
  experience: number;
}

