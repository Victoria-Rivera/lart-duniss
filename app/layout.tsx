import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BarraSesion from "./components/page";

export const metadata: Metadata = {
  title: "Lart_duniss | Pastelería Artesanal",
  description: "Tienda online de pastelería artesanal Lart_duniss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <BarraSesion />
        {children}
      </body>
    </html>
  );
}