import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/Theme";
import SmoothScroll from "@/components/SmoothScroll";
import { LangProvider } from "@/components/Lang";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const URL_ = "https://mr-amr-mohamed.vercel.app";

export const metadata = {
  metadataBase: new URL(URL_),
  title: "Amr Mohamed Ahmed — Senior English Language Expert & AUC Certified Trainer",
  description: "32 years of experience. AUC Certified Trainer specializing in IELTS, TOEFL, and Gulf region curricula.",
  keywords: ["English teacher", "IELTS", "TOEFL", "AUC certified", "English supervisor", "Gulf curriculum", "Egypt"],
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png", apple: "/icons/apple-touch-icon.png" },
  openGraph: { type: "website", url: URL_, siteName: "Mr. Amr Mohamed Ahmed", title: "Tailored expertise for every learning journey", description: "Empowering students and educators across the Middle East with world-class English language expertise.", images: ["/assets/images/thumbnail.jpg"] },
  twitter: { card: "summary_large_image", images: ["/assets/images/thumbnail.jpg"] },
};
// Structured facts for search engines and AI answers. Keep in step with data/content.js.
const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Amr Mohamed Ahmed",
  alternateName: ["Mr. Amr Mohamed", "عمرو محمد أحمد"],
  url: URL_,
  image: `${URL_}/assets/images/profile.jpg`,
  jobTitle: "English Language Supervisor and AUC Certified Trainer",
  worksFor: { "@type": "Organization", name: "Ministry of Education, Egypt" },
  knowsAbout: ["IELTS preparation", "TOEFL preparation", "Academic writing", "Gulf national curricula", "Egyptian English curriculum", "Teacher training"],
  knowsLanguage: ["en", "ar"],
  sameAs: ["https://www.linkedin.com/in/amr-mohammed-94694435b/", "https://youtu.be/EaqgiH3RU_4"],
});

export const viewport = { themeColor: "#0a0e17" };

// Runs before paint: no theme flash. Defaults to dark, honours saved choice.
const noFlash = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.classList.toggle("dark",t==="dark");if(localStorage.getItem("lang")==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl"}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
        <link rel="stylesheet" href="/ai/chat.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </head>
      <body>
        <ThemeProvider><LangProvider><SmoothScroll />{children}</LangProvider></ThemeProvider>
        {/* Existing features, untouched: analytics beacon + AI assistant widget */}
        <script src="/pwa.js" defer />
        <script src="/js/analytics.js" defer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js" defer />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.5/purify.min.js" defer />
        <script type="module" src="/ai/app.js" />
      </body>
    </html>
  );
}
