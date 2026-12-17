import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume to Portfolio",
  description:
    "Transform any PDF resume into a clean, responsive developer portfolio without manual data entry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
