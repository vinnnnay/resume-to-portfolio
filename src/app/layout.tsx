import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css";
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
      <body className="min-h-full flex flex-col bg-[#141414] text-[#F2F2F2]">
        {children}
      </body>
    </html>
  );
}
