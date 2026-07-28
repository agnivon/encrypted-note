import { Metadata } from "next";

const title = "Encrypted Note";
const description = "Secure note storage";

const getSiteUrl = (): string => {
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
};

const siteUrl = getSiteUrl();

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: title,
  description: description,
  generator: title,
  applicationName: title,
  referrer: "origin-when-cross-origin",
  keywords: [
    "Agnivo Neogi",
    "encrypted note",
    "secure note storage",
    "private notes",
    "secure notebook",
    "encrypted notepad",
    "safe note keeping",
    "password-protected notes",
    "secure text storage",
    "confidential notes",
    "end-to-end encryption",
    "encrypted document",
    "privacy-focused notes",
    "secure writing pad",
    "locked notes",
    "note encryption",
  ],
  authors: [{ name: "Agnivo Neogi", url: siteUrl }],
  creator: "Agnivo Neogi",
  publisher: "Agnivo Neogi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: title,
    description: description,
    url: siteUrl,
    siteName: title,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    site: "@agnivon",
    creator: "@agnivon",
  },
};
