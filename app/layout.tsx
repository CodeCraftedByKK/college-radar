import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "College Radar | Find your engineering college by JEE rank",
  description:
    "Explore IITs, NITs, IIITs, state government and private engineering colleges on an interactive map of India using real JoSAA opening and closing ranks.",
  openGraph: {
    title: "College Radar | Find your engineering college by JEE rank",
    description:
      "Real JoSAA cutoffs and an interactive India map to help engineering aspirants discover Safe, Target, and Reach colleges.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}