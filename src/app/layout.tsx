import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "IAPFSAI | Automotive Dealership Operations",
    template: "%s | IAPFSAI",
  },
  description: "IAPFSAI automotive dealership CRM and operations platform demonstration covering customer journeys, bookings, finance coordination, insurance, payments and delivery readiness.",
  applicationName: "IAPFSAI",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
