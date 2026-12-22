import ConnectSection from "../_components/ConnectSection";
import SocialSection from "../_components/SocialSection";
import NewsHeroSection from "./_components/NewsHeroSection";
import NewsNewsletterSection from "./_components/NewsNewsletterSection";
import { pageMetadata } from "@/lib/page-metadata";

export const generateMetadata = pageMetadata("header.news", "news");

export default function Page() {
  return (
    <main className="drone-page min-h-screen">
      <NewsHeroSection />
      <NewsNewsletterSection />
      <SocialSection />
      <ConnectSection />
    </main>
  );
}
