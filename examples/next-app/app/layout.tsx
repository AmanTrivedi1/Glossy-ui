import type { Metadata } from "next";
import { Toaster } from "@glossy-ui/react";
import "./globals.css";
import "@glossy-ui/styles/styles.css";
import "@glossy-ui/react";

export const metadata: Metadata = {
  title: "Glossy UI Consumer Example",
  description: "A Next.js app wired to the local Glossy UI workspace packages.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
