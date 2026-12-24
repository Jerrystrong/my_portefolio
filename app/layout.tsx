import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jérémie Kimpioka | Software Engineer",
  description:
    "Personal portfolio of Jérémie Kimpioka, Software Engineer specializing in web and mobile development.",
  openGraph: {
    title: "Jérémie Kimpioka | Software Engineer",
    description:
      "Explore my projects, skills and journey as a Software Engineer.",
    url: "https://kimpioka.zoraa.tech",
    siteName: "Jérémie Kimpioka Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
