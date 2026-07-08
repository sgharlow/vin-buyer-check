import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIN Buyer Check",
  description: "Decode a VIN, compare seller claims, and get buyer next steps.",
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
