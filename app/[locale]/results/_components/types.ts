import type { WorkPackage } from "./resultsWorkPackages";

export type ResultsTimelineItem = {
  completed?: boolean;
  date: string;
  label: string;
};

export type ResultsPageMessages = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  workPackages: WorkPackage[];
  timeline: {
    title: string;
    events: ResultsTimelineItem[];
  };
};
