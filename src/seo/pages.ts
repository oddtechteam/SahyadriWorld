// Per-route SEO metadata. Shared by the <Seo> component and the build-time
// sitemap (vite.config.ts), so keep this file free of React/browser imports.

export const SITE_URL = "https://www.thesahyadrischool.com";
export const SITE_NAME = "The Sahyadri School";
export const DEFAULT_IMAGE = `${SITE_URL}/assets/img/logo/SHS.webp`;

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const PAGES: Record<string, PageMeta> = {
  "/": {
    title: "The Sahyadri School – CBSE School in Chikhali, Pimpri-Chinchwad",
    description:
      "The Sahyadri School, Chikhali, Pimpri-Chinchwad – holistic CBSE education with modern infrastructure, sports, arts, day boarding and caring teachers. Admissions open for 2026–27.",
  },
  "/about": {
    title: "About Us | The Sahyadri School",
    description:
      "Learn about The Sahyadri School, operated by Shri S P Deshmukh Education Foundation – our vision, CBSE curriculum, campus, day boarding and the values that guide us.",
  },
  "/gallery": {
    title: "Gallery | The Sahyadri School",
    description:
      "Photos and videos of life at The Sahyadri School – classrooms, sports, cultural events, celebrations and campus activities in Chikhali, Pimpri-Chinchwad.",
  },
  "/recent-activities": {
    title: "Recent Activities | The Sahyadri School",
    description:
      "See the latest events, celebrations and student activities at The Sahyadri School, Chikhali, Pimpri-Chinchwad.",
  },
  "/faq": {
    title: "FAQ | The Sahyadri School",
    description:
      "Answers to common questions about The Sahyadri School – curriculum, admissions, grades offered, day boarding, safety, school timings and co-curricular activities.",
  },
  "/Enquire-Now": {
    title: "Admissions Enquiry | The Sahyadri School",
    description:
      "Enquire about admissions at The Sahyadri School, Chikhali, Pimpri-Chinchwad. Learn about the admission process and get in touch with our admissions team.",
  },
  "/contact": {
    title: "Contact Us | The Sahyadri School",
    description:
      "Contact The Sahyadri School – Shine City, Chikhali, Vitthal Nagar, Pimpri-Chinchwad, Maharashtra 411062. Find our address, phone, email and campus map.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | The Sahyadri School",
    description:
      "How The Sahyadri School collects, uses and protects personal information submitted through our website and admission forms.",
  },
  "/terms-conditions": {
    title: "Terms & Conditions | The Sahyadri School",
    description:
      "Terms and conditions for using The Sahyadri School website and online admission form payment services, including refunds.",
  },
  "/sign-in": {
    title: "Sign In | The Sahyadri School",
    description: "Sign in to The Sahyadri School portal.",
    noindex: true,
  },
};

export const NOT_FOUND: PageMeta = {
  title: "Page Not Found | The Sahyadri School",
  description: "The page you are looking for could not be found.",
  noindex: true,
};

// Routes listed in sitemap.xml: every page that isn't noindex.
export const SITEMAP_PATHS = Object.keys(PAGES).filter((p) => !PAGES[p].noindex);

export const canonicalUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
