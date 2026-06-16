import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dinesh Kumar | AI / Machine Learning Engineer",
  description: "Portfolio of Dinesh Kumar, AI and Machine Learning Engineer specializing in NLP, Computer Vision, and Generative AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="min-h-screen bg-background text-foreground overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
