import type { Metadata } from "next";
import { Inter, Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Central Towing Service | 24/7 Towing & Roadside Assistance — St. Cloud, MN",
  description:
    "Operating since 2022 in St. Cloud, Minnesota. 24/7/365 light & medium-duty towing (up to Class 4–6 / 26,000 lbs GVWR), accident recovery, winch-outs, and upfront pricing across St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph. Call (320) 309-3361.",
  icons: {
    icon: "/images/central-towing-favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-clip bg-white text-slate-800">
        {children}
      </body>
    </html>
  );
}
