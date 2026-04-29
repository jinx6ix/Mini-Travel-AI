import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Safari AI — East Africa Itinerary Generator",
  description: "AI-powered safari itinerary generator for all East African countries. Kenya, Tanzania, Uganda, Rwanda, Ethiopia, Zanzibar, Djibouti, Eritrea, Somalia, South Sudan, Burundi.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="min-h-screen relative">{children}</body></html>;
}
