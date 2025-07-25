import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/common/Navbar";
// import MobileNavbar from "@/components/common/MobileNavbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NyayraAI- AI Legal Chatbot with Intelligent Document Retrieval",
  description:
    "NyayraAI offers an AI-powered legal chatbot that uses advanced retrieval-augmented generation (RAG) to provide accurate, context-aware legal answers by accessing your documents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider telemetry={false}>
      <html lang="en">
        <link rel="icon" href="/logo.png" />
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <Navbar />
          {children}
          {/* <MobileNavbar /> */}
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
