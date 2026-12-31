import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K.G. Maheshwari Advocates & Associates | Practice Desk",
  description: "Legal practice management workspace preview."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
