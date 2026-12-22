import type { Metadata } from "next";
import RedirectPage from "@/components/RedirectPage";
import messages from "@/messages/en.json";
import { SITE_URL } from "@/lib/site";

const { title, description, imageAlt } = messages.common.metadata;

// Link previews do not follow the redirect, so "/" needs its own Open Graph.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: messages.common.siteName,
    title,
    description,
    images: [
      {
        url: "/drone4build-social-card.png",
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <RedirectPage to="/en/" />;
}
