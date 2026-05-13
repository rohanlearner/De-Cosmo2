import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CartSync from "@/components/cart/CartSync";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "D Cosmo | Professional Cosmetics B2P Platform",
  description:
    "Premium cosmetic products exclusively for licensed beauty professionals. Elevate your craft with D Cosmo.",
  keywords: ["cosmetics", "professional beauty", "B2P", "skincare", "haircare", "makeup"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <CartDrawer />
          <CartSync />
          <main className="min-h-screen pt-16">{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              style: { borderRadius: "12px", background: "#1f2937", color: "#fff" },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
