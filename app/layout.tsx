import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rahul Yenuganti — Backend Engineer",
  description:
    "Full-stack engineer with a backend focus. I build distributed systems, data-intensive APIs, and complete products. Final year B.Tech student.",
  keywords: [
    "Rahul Yenuganti",
    "backend engineer",
    "distributed systems",
    "Go",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "portfolio",
  ],
  openGraph: {
    title: "Rahul Yenuganti — Backend Engineer",
    description:
      "Full-stack engineer with a backend focus. I build distributed systems, data-intensive APIs, and complete products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
