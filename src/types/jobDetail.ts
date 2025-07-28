import type { Job } from "./jobs";

export type JobContentBlock =
  | {
      type: "text";
      title: string;
      content: string;
    }
  | {
      type: "list";
      title: string;
      items: string[];
    };

export interface HiringStep {
  title: string;
  description: string;
}

export interface JobDetail extends Job {
  detail: JobContentBlock[];
  steps: HiringStep[];
}
