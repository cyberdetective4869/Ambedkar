import "./globals.css";
import Navbar from "@/src/components/Navbar";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Dr B R Ambedkar – Tribute",
  description: "Interactive tribute to Dr B R Ambedkar"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-white text-gray-900"}>

        <Navbar />

        {children}

      </body>
    </html>
  );
}