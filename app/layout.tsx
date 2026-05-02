import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

import CustomCursor from "@/components/CustomCursor";
import SideNav from "@/components/SideNav";
import FrostEffect from "@/components/FrostEffect";
import ParallaxBackground from "@/components/ParallaxBackground";

import { CartProvider } from "@/context/CartContext";
import MiniCart from "@/components/MiniCart";

export const metadata: Metadata = {
  title: "Prime Ice Pop | Ultimate Hydration",
  description: "Experience the ultimate freeze. 10% Coconut Water, 834mg Electrolytes, Zero Sugar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable} antialiased`}>
      <body className="font-sans overflow-x-hidden selection:bg-primeRed selection:text-white">
        <CartProvider>
          <CustomCursor />
          <SideNav />
          <FrostEffect />
          <ParallaxBackground />
          <MiniCart />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
