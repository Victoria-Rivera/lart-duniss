import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BarraSesion from "./components/barraSesion";
import NavbarPrincipal from "./components/navbarPrincipal";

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
      <body className="d-flex flex-column min-vh-100">
        <BarraSesion />
        <NavbarPrincipal />
        <main className="flex-grow-1">{children}</main>
        <footer className="bg-dark text-light text-center py-3 mt-auto">
          <p className="mb-0">&copy; 2026 Lart_duniss - Repostería Artesanal</p>
        </footer>
      </body>
    </html>
  );
}