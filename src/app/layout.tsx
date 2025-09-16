import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const interBody = Inter({
  variable: "--font-inter-body",
  subsets: ["latin"],
});

const montHeader = Montserrat({
  variable: "--font-mont-header",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FullStackVet",
  description: "Full Stack Missions, Veteran Execution",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${interBody.variable} ${montHeader.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
