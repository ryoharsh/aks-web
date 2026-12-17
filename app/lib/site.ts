export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aks.miyal.app";

export const SITE_NAME = "Aks";
export const SITE_TAGLINE = "Understand Yourself.";
export const SITE_DESCRIPTION =
  "Aks is a self-reflection app for Android. Talk or type about your day, track mood and energy, and try small habit changes based on patterns in your own entries.";

/**
 * Android availability.
 * The Play listing URL is derived from the published package id.
 * If the console listing ever uses a different canonical URL, update it here —
 * this constant is the single place CTAs and structured data read from.
 */
export const ANDROID_PACKAGE = "com.miyal.aks";
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;

export const DEVELOPER_NAME = "Harsh Kumar Singh";
export const DEVELOPER_HANDLE = "ryoharsh";
export const DEVELOPER_PORTFOLIO = "https://ryoharsh.vercel.app";
export const STUDIO_NAME = "Miyal";
export const PRIVACY_EMAIL = "harshsc291@gmail.com";
export const CONTACT_EMAIL = "harshsc291@gmail.com";

export const NAV_LINKS = [
  { label: "How it works", href: "/#how" },
  { label: "Inside Aks", href: "/#product" },
  { label: "FAQ", href: "/#faq" },
] as const;

/**
 * Canonical answers about Aks — single source for the visible FAQ section
 * and the FAQPage structured data. Keep answers short, factual, and in sync
 * with the rest of the site so search and answer engines quote us correctly.
 */
export const FAQ_ITEMS = [
  {
    q: "What can I talk about in Aks?",
    a: "Start with something you noticed today. Maybe you felt more focused after a walk, or a meeting left you drained. Type a note, talk to Mirror, or check in with your mood.",
  },
  {
    q: "How does Aks spot a pattern?",
    a: "Aks looks for things that come up together across your reflections. You can read the entries behind a suggestion and decide if it fits. A link between two things doesn’t prove one caused the other.",
  },
  {
    q: "Do I need to connect my calendar?",
    a: "No. Your own reflections are enough to get started. If you’d like to add context, you can connect services like Google Calendar or Todoist and disconnect them later.",
  },
  {
    q: "What does Aks cost?",
    a: "Aks offers in-app subscriptions on Android. Google Play shows the price in your region, how often you’ll be billed, and any available trial before you confirm.",
  },
  {
    q: "What if I paid but still see the paywall?",
    a: "Sign in to the same Aks and Google Play accounts you used to subscribe. In Aks, open Settings, then Subscription, and tap Restore purchases. If your plan still doesn’t appear, contact us before buying again.",
  },
  {
    q: "How do I cancel a subscription?",
    a: "Open Google Play, tap your profile picture, then Payments & subscriptions and Subscriptions. Choose Aks and tap Cancel subscription. Deleting the app or your account won’t cancel billing.",
  },
] as const;

export const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Aks",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android",
      identifier: ANDROID_PACKAGE,
      downloadUrl: PLAY_STORE_URL,
      description: SITE_DESCRIPTION,
      author: { "@id": "#harsh-kumar-singh" },
      maintainer: { "@id": "#miyal" },
    },
    {
      "@type": "Person",
      "@id": "#harsh-kumar-singh",
      name: DEVELOPER_NAME,
      alternateName: DEVELOPER_HANDLE,
      url: DEVELOPER_PORTFOLIO,
    },
    {
      "@type": "Organization",
      "@id": "#miyal",
      name: STUDIO_NAME,
      founder: { "@id": "#harsh-kumar-singh" },
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": "#miyal" },
    },
  ],
};
