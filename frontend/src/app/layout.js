// layout.js (or RootLayout.js)
import { Merriweather, Montserrat, Outfit } from "next/font/google";
import "./globals.css";
import Nav from "./components/DesktopHeader";
import Footer from "./components/Footer";
import { AppProvider } from "./context/AppContext";
import DesktopHeader from "./components/DesktopHeader";
import MobileHeader from "./components/MobileHeader";
import BackToTop from "@/components/common/BackToTop";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata = {
  title: "Consultancy",
  description: "Your Journey Abroad Begins Here.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressContentEditableWarning suppressHydrationWarning>
      <body className={`${outfit.className} antialiased`} suppressContentEditableWarning suppressHydrationWarning>
        <AppProvider>
          <MobileHeader />
          <DesktopHeader />
          <main className="mx-auto max-w-[1900px]">{children}</main>
          <BackToTop />
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
