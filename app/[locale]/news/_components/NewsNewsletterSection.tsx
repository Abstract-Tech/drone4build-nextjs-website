"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Download, FileText } from "lucide-react";
import { trackClick } from "@/lib/ga";
import {
  ScrollRevealSection,
  SectionSubtitle,
  SectionTitle,
} from "@/components/layout/section";
import Chip from "@/components/ui/chip";
import Button from "@/components/ui/button";
import Link from "@/components/ui/link";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function NewsNewsletterSection() {
  const t = useTranslations("newsPage.newsletter");
  const [activeTab, setActiveTab] = useState("first");

  const issues = {
    first: {
      code: t("issues.first.code"),
      label: t("issues.first.label"),
    },
    second: {
      code: t("issues.second.code"),
      label: t("issues.second.label"),
    },
  };
  const comingSoon = {
    description: t("comingSoon.description"),
    followHref: "https://www.linkedin.com/company/drone4build/",
    followLabel: t("comingSoon.followLabel"),
    highlights: [
      {
        lead: t("comingSoon.highlights.validation.lead"),
        rest: t("comingSoon.highlights.validation.rest"),
      },
      {
        lead: t("comingSoon.highlights.platform.lead"),
        rest: t("comingSoon.highlights.platform.rest"),
      },
      {
        lead: t("comingSoon.highlights.pilot.lead"),
        rest: t("comingSoon.highlights.pilot.rest"),
      },
      {
        lead: t("comingSoon.highlights.events.lead"),
        rest: t("comingSoon.highlights.events.rest"),
      },
    ],
    issueLabel: t("comingSoon.issueLabel"),
    previewLabel: t("comingSoon.previewLabel"),
    signupHref: "https://forms.gle/Wo59Hk4QX3RJryyC7",
    signupLabel: t("comingSoon.signupLabel"),
    title: t("comingSoon.title"),
  };
  const firstIssue = {
    badge: t("firstIssue.badge"),
    coverAlt: t("firstIssue.coverAlt"),
    coverSrc: "/newsletters/drone4build-newsletter-01-cover.jpg",
    date: t("firstIssue.date"),
    description: t("firstIssue.description"),
    downloadFilename: "Drone4Build-Newsletter-01-Oct-2026.pdf",
    downloadHref: "/newsletters/drone4build-newsletter-01.pdf",
    downloadLabel: t("firstIssue.downloadLabel"),
    highlights: [
      {
        lead: t("firstIssue.highlights.kickoff.lead"),
        rest: t("firstIssue.highlights.kickoff.rest"),
      },
      {
        lead: t("firstIssue.highlights.wp2.lead"),
        rest: t("firstIssue.highlights.wp2.rest"),
      },
      {
        lead: t("firstIssue.highlights.madrid.lead"),
        rest: t("firstIssue.highlights.madrid.rest"),
      },
      {
        lead: t("firstIssue.highlights.wp3.lead"),
        rest: t("firstIssue.highlights.wp3.rest"),
      },
    ],
    title: t("firstIssue.title"),
  };
  const title = t("title");
  const description = t("description");

  return (
    <ScrollRevealSection className="bg-slate-50">
      <SectionTitle>{title}</SectionTitle>
      <SectionSubtitle className="max-w-3xl">
        {description}
      </SectionSubtitle>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="mt-8"
      >
        <TabsList
          aria-label="Newsletter issues"
          className="w-full max-w-2xl justify-start gap-6 rounded-none border-x-0 border-t-0 border-b border-slate-200 bg-transparent p-0"
        >
          <TabsTrigger
            value="first"
            className="relative flex min-h-16 flex-1 flex-col items-start justify-center gap-1 rounded-none border-b-2 border-transparent bg-transparent px-1 py-3 text-left transition-colors focus:ring-0 focus:outline-none focus-visible:rounded-md hover:bg-transparent hover:text-(--brand-orange) data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-(--brand-blue) data-[state=active]:shadow-none data-[state=active]:hover:text-(--brand-blue)"
          >
            {activeTab === "first" ? (
              <motion.span
                layoutId="newsletter-active-underline"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-(--brand-orange)"
                transition={{ duration: 0.2, ease: "easeOut" }}
                aria-hidden="true"
              />
            ) : null}
            <span className="text-2xl leading-none text-(--brand-orange)">
              {issues.first.code}
            </span>
            <span className="text-xs uppercase tracking-wide">
              {issues.first.label}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="second"
            className="relative flex min-h-16 flex-1 flex-col items-start justify-center gap-1 rounded-none border-b-2 border-transparent bg-transparent px-1 py-3 text-left transition-colors focus:ring-0 focus:outline-none focus-visible:rounded-md hover:bg-transparent hover:text-(--brand-orange) data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-(--brand-blue) data-[state=active]:shadow-none data-[state=active]:hover:text-(--brand-blue)"
          >
            {activeTab === "second" ? (
              <motion.span
                layoutId="newsletter-active-underline"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-(--brand-orange)"
                transition={{ duration: 0.2, ease: "easeOut" }}
                aria-hidden="true"
              />
            ) : null}
            <span className="text-2xl leading-none text-(--brand-orange)">
              {issues.second.code}
            </span>
            <span className="text-xs uppercase tracking-wide">
              {issues.second.label}
            </span>
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <TabsContent value={activeTab} forceMount>
              {activeTab === "first" ? (
                <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] md:grid-cols-[minmax(220px,320px)_1fr] md:gap-10 md:p-8">
                  <div className="relative mx-auto h-fit w-full max-w-sm self-start md:max-w-none">
                    <div className="absolute inset-4 -bottom-4 -right-3 rounded-xl bg-(--brand-orange) opacity-90" />
                    <div className="relative aspect-[1/1.414] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl/20">
                      <Image
                        src={firstIssue.coverSrc}
                        alt={firstIssue.coverAlt}
                        fill
                        sizes="(min-width: 768px) 320px, 80vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2">
                      <Chip variant="orange" size="sm">
                        {firstIssue.badge}
                      </Chip>
                      <Chip variant="light" size="sm">
                        {firstIssue.date}
                      </Chip>
                    </div>

                    <h3 className="mt-4 text-3xl text-(--brand-blue)">
                      {firstIssue.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-(--brand-blue)">
                      {firstIssue.description}
                    </p>

                    <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-(--brand-blue) sm:grid-cols-2">
                      {firstIssue.highlights.map((highlight) => (
                        <li
                          key={`${highlight.lead}-${highlight.rest}`}
                          className="flex gap-3"
                        >
                          <span
                            className="mt-2 size-2 shrink-0 rounded-full bg-(--brand-orange)"
                            aria-hidden="true"
                          />
                          <span>
                            <strong>{highlight.lead}</strong>
                            {highlight.rest}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        href={firstIssue.downloadHref}
                        download={firstIssue.downloadFilename}
                        size="md"
                        onClick={() => trackClick("newsletter_download")}
                      >
                        <Download aria-hidden="true" />
                        {firstIssue.downloadLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-[var(--shadow-soft)] md:grid-cols-[minmax(220px,320px)_1fr] md:gap-10 md:p-8">
                  <div className="relative mx-auto h-fit w-full max-w-sm self-start md:max-w-none">
                    <div className="absolute inset-4 -bottom-4 -right-3 rounded-xl bg-(--brand-orange) opacity-90" />
                    <div className="relative flex aspect-[1/1.414] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                      <span className="absolute left-4 top-4 font-display text-5xl leading-none text-(--brand-blue)/15">
                        #2
                      </span>
                      <FileText
                        className="size-16 text-(--brand-orange)"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-(--brand-orange)">
                        {comingSoon.previewLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2">
                      <Chip variant="orange" size="sm">
                        {issues.second.label}
                      </Chip>
                      <Chip variant="light" size="sm">
                        {comingSoon.issueLabel}
                      </Chip>
                    </div>
                    <h3 className="mt-4 text-3xl text-(--brand-blue)">
                      {comingSoon.title}
                    </h3>
                    <p className="mt-4 max-w-4xl text-base leading-relaxed text-(--brand-blue)">
                      {comingSoon.description}
                    </p>

                    <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-(--brand-blue) sm:grid-cols-2">
                      {comingSoon.highlights.map((highlight) => (
                        <li
                          key={`${highlight.lead}-${highlight.rest}`}
                          className="flex gap-3"
                        >
                          <span
                            className="mt-2 size-2 shrink-0 rounded-full bg-(--brand-orange)"
                            aria-hidden="true"
                          />
                          <span>
                            <strong>{highlight.lead}</strong>
                            {highlight.rest}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button asChild>
                        <a
                          href={comingSoon.signupHref}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => trackClick("newsletter_signup")}
                        >
                          {comingSoon.signupLabel}
                        </a>
                      </Button>
                      <Button asChild variant="outline">
                        <a
                          href={comingSoon.followHref}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => trackClick("newsletter_linkedin")}
                        >
                          {comingSoon.followLabel}
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </ScrollRevealSection>
  );
}
