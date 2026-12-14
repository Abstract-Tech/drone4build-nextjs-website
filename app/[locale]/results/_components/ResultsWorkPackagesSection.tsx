"use client";

import { Download, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Chip from "@/components/ui/chip";
import { ContentCard } from "@/components/ui/card";
import {
  ScrollRevealSection,
  SectionSubtitle,
  SectionTitle,
} from "@/components/layout/section";
import Link from "@/components/ui/link";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  type WorkPackage,
  type WorkPackagePanel,
} from "./resultsWorkPackages";

function WorkPackagePanel({ panel }: { panel: WorkPackagePanel }) {
  const isExternal = panel.cta?.href.startsWith("http");

  return (
    <TabsContent
      value={panel.id}
      className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] md:p-8"
    >
      <h3 className="text-2xl text-(--brand-blue)">{panel.title}</h3>

      {panel.tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {panel.tags.map((tag, index) => (
            <Chip
              key={`${tag.label}-${index}`}
              variant={tag.variant ?? "light"}
              size="sm"
            >
              {tag.label}
            </Chip>
          ))}
        </div>
      ) : null}

      <p className="mt-4 max-w-5xl text-base leading-relaxed text-(--brand-blue)">
        {panel.summary}
      </p>

      {panel.cta ? (
        <div className="mt-5">
          <Link
            href={panel.cta.href}
            download={panel.cta.download}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            size="sm"
            className="gap-2"
          >
            {isExternal ? (
              <ExternalLink aria-hidden="true" />
            ) : (
              <Download aria-hidden="true" />
            )}
            {panel.cta.label}
          </Link>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {panel.findings.map((finding) => (
          <ContentCard
            key={finding.title}
            animated={false}
            title={finding.title}
            description={finding.description}
          />
        ))}
      </div>
    </TabsContent>
  );
}

function WorkPackageTabs({ workPackage }: { workPackage: WorkPackage }) {
  const [activeTab, setActiveTab] = useState(workPackage.tabs[0]?.id ?? "");

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      className="mt-8"
    >
      <TabsList
        aria-label={`${workPackage.title} sections`}
        className="w-full justify-start gap-6 rounded-none border-x-0 border-t-0 border-b border-slate-200 bg-transparent p-0"
      >
        {workPackage.tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="relative flex min-h-16 flex-1 flex-col items-start justify-center gap-1 rounded-none border-b-2 border-transparent bg-transparent px-1 py-3 text-left transition-colors focus:ring-0 focus:outline-none focus-visible:rounded-md hover:bg-transparent hover:text-(--brand-orange) data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-(--brand-blue) data-[state=active]:shadow-none data-[state=active]:hover:text-(--brand-blue)"
          >
            {activeTab === tab.id ? (
              <motion.span
                layoutId={`results-${workPackage.id}-active-underline`}
                className="absolute inset-x-0 bottom-0 h-0.5 bg-(--brand-orange)"
                transition={{ duration: 0.2, ease: "easeOut" }}
                aria-hidden="true"
              />
            ) : null}
            <span className="text-xl leading-none text-(--brand-orange)">
              {tab.code}
            </span>
            <span className="text-xs uppercase tracking-wide">
              {tab.label}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      <motion.div layout className="grid">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeTab}
            layout
            className="col-start-1 row-start-1"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {workPackage.tabs.map((panel) =>
              panel.id === activeTab ? (
                <WorkPackagePanel key={panel.id} panel={panel} />
              ) : null,
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </Tabs>
  );
}

type ResultsWorkPackagesSectionProps = {
  workPackages: WorkPackage[];
};

export default function ResultsWorkPackagesSection({
  workPackages,
}: ResultsWorkPackagesSectionProps) {
  return (
    <>
      {workPackages.map((workPackage, index) => (
        <ScrollRevealSection
          key={workPackage.id}
          className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
        >
          <SectionTitle>{workPackage.title}</SectionTitle>
          <div className="mt-6 flex flex-wrap gap-2">
            {workPackage.tags.map((tag, tagIndex) => (
              <Chip
                key={`${tag.label}-${tagIndex}`}
                variant={tag.variant ?? "light"}
                size="sm"
              >
                {tag.label}
              </Chip>
            ))}
          </div>
          <SectionSubtitle className="mt-5 max-w-5xl">
            {workPackage.summary}
          </SectionSubtitle>
          <WorkPackageTabs workPackage={workPackage} />
        </ScrollRevealSection>
      ))}
    </>
  );
}
