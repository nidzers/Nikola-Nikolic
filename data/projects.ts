export type Project = {
  id: string;
  tag: string;
  title: string;
  tall: boolean;
  thumbnail: string;
  clip?: string; // short silent loop shown in the card
  youtube?: string; // opens the YouTube player
  file?: string; // or plays our own file with sound
};

const short = (id: string, title: string, youtube?: string): Project => ({
  id,
  tag: "Short-Form",
  title,
  tall: true,
  thumbnail: `/stills/${id}.webp`,
  clip: `/clips/${id}.mp4`,
  youtube,
  file: youtube ? undefined : `/clips/${id}-full.mp4`,
});

const long = (id: string, title: string, youtube: string, tag = "Long-Form"): Project => ({
  id,
  tag,
  title,
  tall: false,
  thumbnail: `/stills/${id}.webp`,
  youtube,
});

const ad = (id: string, tag: string, title: string): Project => ({
  id,
  tag,
  title,
  tall: true,
  thumbnail: `/stills/${id}.webp`,
  clip: `/clips/${id}.mp4`,
  file: `/clips/${id}-full.mp4`,
});

// Shown in the hero
export const heroProject: Project = short("junny", "Junny Yang");

export const shortFormProjects: Project[] = [
  short("levrone", "Kevin Levrone Podcast", "qR-Gjtr09xo"),
  short("conor", "Conor Podcast Trailer", "cr4tpzKa_qk"),
  short("nick", "Nick Keys", "WU-NVtKZg6Q"),
  short("pep", "Pep AI", "N9Km6rZOIhE"),
];

export const longFormProjects: Project[] = [
  long("david-long", "David Long", "LHIC7P6Mz1w"),
  long("transit-flow", "Transit Flow", "IRzA3ApaOcI"),
  long("astrum", "Astrum", "VMbIQACw6Pg", "Long-Form, sample edit"),
];

export const adProjects: Project[] = [
  ad("wine", "Street interview", "Wine"),
  ad("perfume", "Crochet", "Perfume"),
  ad("milk", "Claymation", "Milk drink"),
  ad("beetroot", "3D characters", "Beetroot"),
  ad("dog", "Creator style", "Dog harness"),
];

export type SystemStep = { number: string; title: string; description: string };

export const systemSteps: SystemStep[] = [
  {
    number: "01",
    title: "Your offer",
    description: "We make it clear what you sell and why people should buy it.",
  },
  {
    number: "02",
    title: "Videos and ads",
    description:
      "You film and I do the rest. No time to film? I can make ads without you on camera.",
  },
  {
    number: "03",
    title: "Your page",
    description: "One simple page that turns visitors into calls.",
  },
  {
    number: "04",
    title: "Follow-up",
    description: "I set up quick replies, so new leads don't sit and wait.",
  },
  {
    number: "05",
    title: "The numbers",
    description: "Every month we keep what works and drop the rest.",
  },
];

export type VideoTestimonial = Project & { quote: string; role?: string };

const client = (
  id: string,
  title: string,
  youtube: string,
  quote: string,
  role?: string
): VideoTestimonial => ({
  id,
  tag: "Client Testimonial",
  title,
  tall: true,
  thumbnail: `/stills/${id}.webp`,
  youtube,
  quote,
  role,
});

// Quotes are the clients' own words from these videos.
export const videoTestimonials: VideoTestimonial[] = [
  client(
    "scott",
    "Scott Nathan",
    "NbEM3UxrTy0",
    "Very talented and very good, and I recommend them without reservation.",
    "Host of the Bad Decisions Podcast"
  ),
  client("bradley", "Bradley Clark", "qZgS_yFyfBs", "Second to none. I'm so pleased with your work."),
  client(
    "ivana",
    "Ivana",
    "gnHjtCFYno8",
    "You just film yourself and leave the rest to him.",
    "Translated from Serbian"
  ),
];

export const INSTAGRAM_URL = "https://www.instagram.com/nikolaxnik/";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/nikola-nikoli%C4%87-35375a1aa/";
export const TWITTER_URL = "https://x.com/nikolicxnikolaa";
export const WHATSAPP_URL = "https://wa.me/381628751260?text=Hi%20Nikola%2C%20I%20saw%20your%20site.%20This%20is%20what%20I%20sell%3A%20";
export const CONTACT_EMAIL = "nikolicxnikola@gmail.com";
