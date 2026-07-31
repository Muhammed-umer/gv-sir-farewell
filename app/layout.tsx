import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Tribute to Dr. G. Venkatachalam — 30 Years of Excellence",
  description: "A special farewell tribute website celebrating Dr. G. Venkatachalam's 30 years of mentorship and academic milestones at GCE Erode.",
  keywords: ["Farewell", "Dr. G. Venkatachalam", "GV Sir", "GCE Erode", "Tribute", "Mentorship"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
