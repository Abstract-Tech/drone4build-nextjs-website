export type WorkPackageTag = {
  label: string;
  variant?: "orange" | "light";
};

export type WorkPackagePanel = {
  code: string;
  cta?: {
    download?: string;
    href: string;
    label: string;
  };
  findings: {
    description: string;
    title: string;
  }[];
  id: string;
  label: string;
  summary: string;
  tags: WorkPackageTag[];
  title: string;
};

export type WorkPackage = {
  id: string;
  summary: string;
  tabs: WorkPackagePanel[];
  tags: WorkPackageTag[];
  title: string;
};
