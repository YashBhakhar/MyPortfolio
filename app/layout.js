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

export const metadata = {
  title: "Yash Bhakhar — Full-Stack Software Engineer",
  description:
    "Full Stack Engineer with 5 years building SaaS, FinTech and legal-tech products with React, Next.js, Node.js, NestJS, Python (FastAPI) and AI/LLM features. Based in Surat, India.",
  openGraph: {
    title: "Yash Bhakhar — Full-Stack Software Engineer",
    description:
      "Full Stack Engineer with 5 years building SaaS, FinTech and legal-tech products with React, Next.js, Node.js, NestJS, Python (FastAPI) and AI/LLM features. Based in Surat, India.",
    url: "https://yash-bhakhar.netlify.app",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
