// Static host, no middleware: old URLs without a locale redirect from the page itself.
// The script redirects before anything is painted; the meta refresh covers no-JS.
export default function RedirectPage({ to }: { to: string }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace("${to}" + location.search + location.hash)`,
        }}
      />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${to}`} />
      </noscript>
    </>
  );
}
