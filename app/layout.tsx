import "./globals.css";
import React from "react";

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata = {
  title: "Dr. B. R. Ambedkar Tribute",
  description: "Interactive tribute to Dr. B. R. Ambedkar",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
