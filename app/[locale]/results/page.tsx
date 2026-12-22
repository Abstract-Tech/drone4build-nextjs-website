import { getMessages } from "next-intl/server";
import ResultsHeroSection from "./_components/ResultsHeroSection";
import ResultsTimelineSection from "./_components/ResultsTimelineSection";
import ResultsWorkPackagesSection from "./_components/ResultsWorkPackagesSection";
import type { ResultsPageMessages } from "./_components/types";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("header.results", "results");

export default async function Page() {
  const messages = await getMessages();
  const results = messages.resultsPage as ResultsPageMessages;

  return (
    <main className="drone-page min-h-screen">
      <ResultsHeroSection hero={results.hero} />
      <ResultsWorkPackagesSection workPackages={results.workPackages} />
      <ResultsTimelineSection timeline={results.timeline} />
    </main>
  );
}
