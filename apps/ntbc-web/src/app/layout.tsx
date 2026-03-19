import type {Metadata} from "next";
import {Geologica} from "next/font/google";
import "./globals.css";
import Script from "next/script";
import {GoogleAnalytics} from "@next/third-parties/google";

const geologicaSans = Geologica({
  variable: "--font-geologica-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Setting Aside Natural Wild Places - The Nature Trust of British Columbia",
  description:
    "The Nature Trust of British Columbia is dedicated to conserving BC’s biological diversity by securing and managing critical habitat across the province.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://sky.blackbaudcdn.net/static/og-web-loader/1/main.js"
          data-envid="p-IbyUxe_02UCBxx8N5GZ4vQ"
          data-zone="can"
        ></Script>
        <GoogleAnalytics gaId="G-PKT0S4DEQP" />
      </head>
      <body className={`${geologicaSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
