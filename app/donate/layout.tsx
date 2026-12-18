import { Cormorant_Garamond, Inter } from "next/font/google";

// The donate page has its own type pair. Headings pick up Cormorant by
// overriding the site-wide --font-playfair variable inside this wrapper.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "500", "600", "700"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-inter" });

// The page itself is a client component, so its metadata lives here. Without
// this, /donate showed the homepage's title and description in search results.
export const metadata = {
  alternates: { canonical: "/donate" },
  title: "Donate | Tomchei Shabbos of Florida",
  description:
    "Donate online to Tomchei Shabbos of Florida, one time or monthly. Your tax-deductible gift provides Shabbos food packages to local families in need. 501(c)(3).",
};

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${cormorant.variable} ${inter.variable} `} style={{ fontFamily: "var(--font-inter), sans-serif", fontVariantNumeric: "lining-nums" }}>
      {children}
    </div>
  );
}
