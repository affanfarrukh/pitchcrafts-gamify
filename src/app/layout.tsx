import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pitchcrafts Gamify — Interactive Startup Learning",
  description:
    "Learn startup fundamentals through interactive simulation, consequences, and gamified challenges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
