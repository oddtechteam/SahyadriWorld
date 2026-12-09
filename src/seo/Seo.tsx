import { Head } from "vite-react-ssg";
import { useLocation } from "react-router-dom";
import { DEFAULT_IMAGE, NOT_FOUND, PAGES, SITE_NAME, canonicalUrl } from "./pages";

// Head tags for the current route, looked up from PAGES.
const Seo = () => {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const meta = PAGES[path] ?? NOT_FOUND;
  const url = canonicalUrl(path);

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.noindex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <link rel="canonical" href={url} />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />
    </Head>
  );
};

export default Seo;

// FAQPage structured data for a list of visible questions/answers.
export const FaqJsonLd = ({ items }: { items: { q: string; a: string }[] }) => (
  <Head>
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      })}
    </script>
  </Head>
);
