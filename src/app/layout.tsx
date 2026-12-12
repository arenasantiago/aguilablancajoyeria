import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aguilablancajoyeria.store";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Águila Blanca Joyería | Joyería en Plata Ley 925 y 950 en Colombia",
    template: "%s | Águila Blanca Joyería",
  },
  description:
    "Joyería contemporánea en plata sólida ley 925 y 950 en Colombia. Anillos, cadenas, pulseras, aretes, dijes y collares con envíos a todo el país y pagos seguros con Wompi.",
  keywords: [
    "joyería plata 925 Colombia",
    "joyería plata 950 Colombia",
    "anillos de plata Colombia",
    "cadenas de plata 925",
    "Águila Blanca Joyería",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteUrl,
    siteName: "Águila Blanca Joyería",
    title: "Águila Blanca Joyería | Plata Ley 925 y 950",
    description:
      "Lujo silencioso en plata sólida ley 925 y 950. Envíos a toda Colombia.",
    images: [{ url: "/img/04-hero-desktop.jpeg", width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#F7F6F2] text-[#17191C] antialiased">
        {children}
      </body>
    </html>
  );
}
