export type Metric = {
  value: string;
  label: string;
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  href: string;
  thumbnail: string;
  metrics: Metric[];
};

const thumb = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
const thumbFallback = (id: string) =>
  `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

export { thumbFallback };

// PLACEHOLDER portfolio — replace `id` with real public YouTube IDs and update
// titles/metrics once Nik's videos are public.
export const longFormProjects: Project[] = [
  {
    id: "LHIC7P6Mz1w",
    tag: "Long-Form Content",
    title: "David Long",
    href: "https://youtu.be/LHIC7P6Mz1w",
    thumbnail: thumb("LHIC7P6Mz1w"),
    metrics: [
      { value: "Long-Form", label: "Format" },
      { value: "16:9", label: "Horizontal" },
    ],
  },
  {
    id: "VMbIQACw6Pg",
    tag: "Long-Form Content",
    title: "Astrum",
    href: "https://youtu.be/VMbIQACw6Pg",
    thumbnail: thumb("VMbIQACw6Pg"),
    metrics: [
      { value: "Long-Form", label: "Format" },
      { value: "16:9", label: "Horizontal" },
    ],
  },
  {
    id: "IRzA3ApaOcI",
    tag: "Long-Form Content",
    title: "Transit Flow",
    href: "https://youtu.be/IRzA3ApaOcI",
    thumbnail: thumb("IRzA3ApaOcI"),
    metrics: [
      { value: "Long-Form", label: "Format" },
      { value: "16:9", label: "Horizontal" },
    ],
  },
];

export const shortFormProjects: Project[] = [
  {
    id: "qR-Gjtr09xo",
    tag: "Short-Form Content",
    title: "Kevin Levrone Podcast",
    href: "https://youtube.com/shorts/qR-Gjtr09xo",
    thumbnail: thumb("qR-Gjtr09xo"),
    metrics: [
      { value: "Podcast", label: "Format" },
      { value: "9:16", label: "Vertical" },
    ],
  },
  {
    id: "cr4tpzKa_qk",
    tag: "Short-Form Content",
    title: "Conor Podcast Trailer",
    href: "https://youtube.com/shorts/cr4tpzKa_qk",
    thumbnail: thumb("cr4tpzKa_qk"),
    metrics: [
      { value: "Trailer", label: "Format" },
      { value: "9:16", label: "Vertical" },
    ],
  },
  {
    id: "WU-NVtKZg6Q",
    tag: "Short-Form Content",
    title: "Nick Keys",
    href: "https://youtube.com/shorts/WU-NVtKZg6Q",
    thumbnail: thumb("WU-NVtKZg6Q"),
    metrics: [
      { value: "Short", label: "Format" },
      { value: "9:16", label: "Vertical" },
    ],
  },
  {
    id: "N9Km6rZOIhE",
    tag: "Short-Form Content",
    title: "Pep AI",
    href: "https://youtube.com/shorts/N9Km6rZOIhE",
    thumbnail: thumb("N9Km6rZOIhE"),
    metrics: [
      { value: "Short", label: "Format" },
      { value: "9:16", label: "Vertical" },
    ],
  },
];

export type SystemStep = {
  number: string;
  title: string;
  description: string;
};

export const systemSteps: SystemStep[] = [
  {
    number: "01",
    title: "Audience & Market Research",
    description:
      "Finding what your audience actually cares about before anything gets made. Data first, content second.",
  },
  {
    number: "02",
    title: "Content Strategy & Positioning",
    description:
      "Turning your brand into a clear message and a content plan built to grow attention and trust.",
  },
  {
    number: "03",
    title: "Scripting & Ideation",
    description:
      "Hooks, angles, and narratives designed to stop the scroll and keep people watching.",
  },
  {
    number: "04",
    title: "Production & Editing",
    description:
      "High-quality short and long-form content that matches premium brands without the bloated budget.",
  },
  {
    number: "05",
    title: "Distribution & Growth",
    description:
      "Publishing across every platform that matters, then reading the data to double down on what works.",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

// PLACEHOLDER stats — replace with Nik's real numbers.
export const stats: Stat[] = [
  { value: 9, suffix: "M+", label: "Total Views Generated" },
  { value: 25, suffix: "%+", label: "Avg. Engagement Lift" },
  { value: 40, suffix: "+", label: "Projects Delivered" },
  { value: 3, suffix: "+ yrs", label: "In Content Marketing" },
];

export type VideoTestimonial = {
  id: string;
  name: string;
  href: string;
  thumbnail: string;
};

// Video testimonials — real client videos.
export const videoTestimonials: VideoTestimonial[] = [
  {
    id: "qZgS_yFyfBs",
    name: "Bradley Clark",
    href: "https://youtube.com/shorts/qZgS_yFyfBs",
    thumbnail: thumb("qZgS_yFyfBs"),
  },
  {
    id: "NbEM3UxrTy0",
    name: "Scott Nathan",
    href: "https://youtube.com/shorts/NbEM3UxrTy0",
    thumbnail: thumb("NbEM3UxrTy0"),
  },
  {
    id: "gnHjtCFYno8",
    name: "Ivana",
    href: "https://youtube.com/shorts/gnHjtCFYno8",
    thumbnail: thumb("gnHjtCFYno8"),
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initial: string;
};

// PLACEHOLDER text testimonials — no longer used (replaced by video testimonials).
export const testimonials: Testimonial[] = [];

export const SHOWREEL_ID = "";
export const INSTAGRAM_URL = "https://www.instagram.com/nikolaxnik/";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/nikola-nikolić-35375a1aa/";
export const TWITTER_URL = "https://x.com/nikolicxnikolaa";
export const WHATSAPP_URL = "https://wa.me/628751260";
export const CONTACT_EMAIL = "nikolicxnikola@gmail.com";
