import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NotFound from "@/components/NotFound";
import messages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: `Drone4Build | ${messages.notFound.title}`,
};

// Becomes 404.html. A static host serves that one file for every unknown URL,
// so it is English only.
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider
            locale="en"
            messages={messages}
            timeZone="Europe/Berlin"
          >
            <Header />
            <NotFound />
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
