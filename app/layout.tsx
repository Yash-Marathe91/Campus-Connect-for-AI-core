import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusConnect | Ambassador Platform",
  description: "The high-octane platform for student leaders and campus ambassadors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full font-inter selection:bg-primary/30 selection:text-primary">
        {children}
      </body>
    </html>

  );
}


