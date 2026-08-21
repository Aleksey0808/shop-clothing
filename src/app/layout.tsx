import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { getInitialSettings } from "@/lib/server-settings";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header/header";
import { Footer } from "@/components/footer/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CookieConsentBanner } from "@/components/cookie-consent/cookie-consent-banner";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "COLT Supply Co. — Built once. Worn by two.",
  description:
    "Heritage-built menswear and boys' clothing: jackets, denim and tees cut in matching adult and junior sizes.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { theme, locale, currency } = await getInitialSettings();

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${inter.variable} ${theme === "dark" ? "dark" : ""} h-full antialiased`}
      style={{ colorScheme: theme }}
    >
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <Providers theme={theme} locale={locale} currency={currency}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <CookieConsentBanner />
        </Providers>
      </body>
    </html>
  );
}
