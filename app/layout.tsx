import type { Metadata } from "next";
import { ReactLenis } from "lenis/react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Revaa Interior | Designing Homes Around Your Life",
    template: "%s | Revaa Interior",
  },
  description:
    "Revaa Interior crafts bespoke living spaces that feel like home — warm, purposeful, and timeless. From modular kitchens to complete home transformations.",
  keywords: [
    "interior design",
    "luxury interiors",
    "modular kitchen",
    "home design",
    "Revaa Interior",
    "bespoke interiors",
    "residential design",
  ],
  authors: [{ name: "Revaa Interior", url: "https://revaainterior.com" }],
  creator: "Revaa Interior",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://revaainterior.com",
    title: "Revaa Interior | Designing Homes Around Your Life",
    description:
      "We design the backdrop of everyday life. Morning coffee. Family dinners. Quiet evenings. Every space created around the people who live there.",
    siteName: "Revaa Interior",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Revaa Interior — Luxury Interior Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revaa Interior | Designing Homes Around Your Life",
    description: "Bespoke luxury interior design. Warm, purposeful, timeless.",
    images: ["/images/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        {/* Cormorant Garamond — Elegant Serif */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        {/* Satoshi — Modern Sans */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "InteriorDesigner",
              name: "Revaa Interior",
              url: "https://revaainterior.com",
              description:
                "Luxury interior design studio specialising in modular kitchens, bedrooms, living rooms and complete home transformations.",
              sameAs: ["https://www.instagram.com/revaainterior"],
            }),
          }}
        />
      </head>
      <body>
        <ReactLenis root options={{ lerp: 0.08, duration: 1.4, smoothWheel: true }}>
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}
