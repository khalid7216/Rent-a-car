import type { Metadata } from "next";
import "./globals.css";
import NavbarWrapper from "@/components/layout/NavbarWrapper";

export const metadata: Metadata = {
  title: "RENT/CAR — Premium Vehicle Rentals",
  description:
    "Experience the extraordinary. Hand-selected fleet of luxury, sports, and executive vehicles available for daily, weekly, and monthly rental.",
  keywords: ["car rental", "luxury cars", "sports cars", "vehicle rental", "premium fleet"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <NavbarWrapper>
          {children}
        </NavbarWrapper>
      </body>
    </html>
  );
}
