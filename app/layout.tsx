import type { Metadata } from "next";
import { Irish_Grover } from "next/font/google";
import "./globals.css";

const irishGrover = Irish_Grover({
  variable: "--font-irish-grover",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "SIGTD",
  description: "Should I Go To Disneyland?",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full m-0">
      <body className={`${irishGrover.className} m-0 min-h-full antialiased`}>
        {children}
      </body>
    </html>
  );
}
