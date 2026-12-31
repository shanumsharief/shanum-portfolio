
import type { ReactNode } from "react";
import "./globals.css";
import SiteMenu from "../components/SiteMenu";
import SmoothScroll from "../components/SmoothScroll";

export const metadata = {
  title: "Khadeeja Shanum",
  description: "AI & Data Science Student Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <SiteMenu/>
        {children}
      </body>
    </html>
  );
}
