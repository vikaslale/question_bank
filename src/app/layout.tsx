import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "./componets/Sidebar";

export const metadata: Metadata = {
  title: "Interview Prep",
  description: "Q&A platform for interview preparation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        {/* Sidebar (desktop) + Topbar (mobile) */}
        <Sidebar />

        {/* Main content */}
        <main className="md:ml-64 p-6"> 
          {children}
        </main>
      </body>
    </html>
  );
}
