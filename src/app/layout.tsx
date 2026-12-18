import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AxleOps | Automotive Dealership Operations",
    template: "%s | AxleOps",
  },
  description: "An IAPFSAI-designed automotive dealership CRM and operations demonstration covering customer journeys, bookings, finance coordination, insurance, payments and delivery readiness.",
  applicationName: "AxleOps",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
