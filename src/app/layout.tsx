"use client";

import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/general/navbar/Navbar";
import Footer from "@/components/general/footer";
import SignIn from "@/components/model/SignIn";
import Search from "@/components/model/Search";
import { useState } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body className={`${poppins.className}  antialiased bg-background`}>
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        {children}
        <Footer></Footer>
        <SignIn />
        <Search />
      </body>
    </html>
  );
}

