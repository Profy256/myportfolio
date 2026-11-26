import type { Metadata, Viewport } from "next";
import { Inter_Tight, Sora, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeAndPreloaderProvider } from "@/components/providers/ThemeAndPreloaderProvider";
import { BASE_PATH } from "@/lib/basePath";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const display = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kafeero Proferious — Software Engineer",
    template: "%s | Kafeero Proferious",
  },
  description:
    "Software engineer in Kampala, Uganda. I build production marketplaces, AI platforms and developer tools with Go, TypeScript, Next.js, Java and Python — deployed on infrastructure I run, and tested with ethical hacking practice.",
  metadataBase: new URL("https://profy256.github.io/"),
  openGraph: {
    type: "website",
    url: "/",
    title: "Kafeero Proferious — Software Engineer",
    description:
      "Production marketplaces, AI platforms and developer tools — engineering, cloud and application security.",
    images: [
      { url: `${BASE_PATH}/og.png`, width: 1200, height: 630, alt: "Kafeero Proferious portfolio" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kafeero Proferious — Software Engineer",
    description: "Production marketplaces, AI platforms and developer tools — cloud and security too.",
    images: [`${BASE_PATH}/og.png`],
  },
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        {/* Applies the stored theme before first paint so light mode is the default
            without a dark flash for visitors who have never toggled. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t="light";try{var s=localStorage.getItem("kp-theme");if(s==="dark"||s==="light")t=s;}catch(e){}document.documentElement.setAttribute("data-theme",t);})();`,
          }}
        />
        <ThemeAndPreloaderProvider>{children}</ThemeAndPreloaderProvider>
      </body>
    </html>
  );
}
