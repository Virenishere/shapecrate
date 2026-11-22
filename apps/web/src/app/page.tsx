import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://shapecrate.vercel.app";

export const metadata: Metadata = {
  title: {
    absolute:
      "Shapecrate — Free Copy-Paste HTML, CSS & Tailwind UI Components",
  },
  description:
    "Shapecrate is a free, open-source library of modern HTML, CSS, and Tailwind UI components. Zero dependencies, no npm installs, 100% copy-paste ready.",
  keywords: [
    "shapecrate",
    "shape crate",
    "shapecrate ui",
    "shapecrate components",
    "shapecrate github",
    "shapecrate free ui components",
    "shapecrate ui library",
    "copy paste UI components",
    "Tailwind CSS components",
    "free HTML CSS buttons",
    "zero dependency UI library",
    "no npm UI components",
    "open source UI library",
    "modern web components",
    "CSS button playground",
    "vanilla CSS components",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Shapecrate — Free Copy-Paste HTML, CSS & Tailwind UI Components",
    description:
      "Shapecrate is a free, open-source library of modern HTML, CSS, and Tailwind UI components. Zero dependencies, no npm installs, 100% copy-paste ready.",
    url: "/",
    images: [
      {
        url: `${siteUrl}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Shapecrate — Free Copy-Paste HTML, CSS & Tailwind UI Components",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shapecrate — Free Copy-Paste HTML, CSS & Tailwind UI Components",
    description:
      "Shapecrate is a free, open-source library of modern HTML, CSS, and Tailwind UI components. Zero dependencies, no npm installs, 100% copy-paste ready.",
    images: [`${siteUrl}/opengraph-image.png`],
  },
};

export default function Home() {
  return <Landing />;
}
