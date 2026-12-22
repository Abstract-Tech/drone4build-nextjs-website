import Link from "next/link";

// Static host, no middleware: a meta refresh sends "/" to the default locale.
export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/en/" />
      <Link href="/en/">Drone4Build</Link>
    </>
  );
}
