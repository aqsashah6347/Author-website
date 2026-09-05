import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import CartDrawer from "@/components/CartDrawer";
import { EditModeProvider } from "@/context/EditModeContext";
import EditModeToggle from "@/components/EditModeToggle";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: "S. A. Shah — Author",
  description: "The official site of author S. A. Shah.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-bone">
               <AuthProvider>
          <EditModeProvider>
            <CartProvider>
              {children}
              <CartDrawer />
              <EditModeToggle />
            </CartProvider>
          </EditModeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}