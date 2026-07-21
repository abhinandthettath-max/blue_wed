import type { Metadata, Viewport } from "next";
import { invitation } from "@/data/invitation";
import "./globals.css";

export const metadata: Metadata = {
  title: `${invitation.couple.jointName} | Royal Wedding Invitation`,
  description:
    "A cinematic luxury Indian wedding invitation experience with an interactive envelope reveal.",
};

export const viewport: Viewport = {
  themeColor: "#071225",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
