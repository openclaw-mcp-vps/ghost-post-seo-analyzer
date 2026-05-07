import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ghost Post SEO Analyzer – Real-time SEO Scoring for Ghost CMS",
  description: "Analyze your Ghost blog posts in real-time for SEO issues, readability, and get actionable fixes before publishing."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="86fb472c-56d0-4d58-b4a7-0c7720832698"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
