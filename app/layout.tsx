import type { Metadata, Viewport } from "next";
import { Anton, Oswald, JetBrains_Mono } from "next/font/google";
import "swiper/css";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stop Burgers & Pizza | Menú",
  description:
    "Menú digital de Stop Burgers & Pizza: pizzas, hamburguesas, chicken zone, hot dogs, pastas, papas y paquetes.",
  applicationName: "Stop Burgers & Pizza",
  keywords: [
    "pizza",
    "hamburguesas",
    "hot dogs",
    "comida rápida",
    "menú",
    "Stop Burgers",
  ],
};

export const viewport: Viewport = {
  themeColor: "#151311",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${anton.variable} ${oswald.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body-md antialiased">{children}</body>
    </html>
  );
}
