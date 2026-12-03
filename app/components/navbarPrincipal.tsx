"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlacesMenu = [
  { href: "/", label: "Home" },
  { href: "/categorias", label: "Categorías" },
  { href: "/ofertas", label: "Ofertas" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
  { href: "/pedidos-especiales", label: "Pedidos Especiales" },
];

export default function NavbarPrincipal() {
  const pathname = usePathname();

  return (
    <header>
      {/* Navbar Superior */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          backgroundColor: "#ffa6ef",
          boxShadow: "0 2px 8px rgba(214, 51, 132, 0.08)",
        }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand d-flex align-items-center" href="/">
            <img
              src="/assets/img/Banner.jpg"
              alt="Logo Lart_duniss"
              width={40}
              height={40}
              className="d-inline-block align-text-top rounded-circle me-2 object-fit-cover"
            />
            <strong style={{ color: "#b02a65" }}>Lart_duniss</strong>
          </Link>

          <div className="d-none d-md-flex justify-content-center flex-grow-1">
            <form
              className="d-flex"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                className="form-control me-2"
                type="search"
                placeholder="Buscar delicias..."
                aria-label="Buscar"
              />
              <button className="btn btn-outline-danger" type="submit">
                Buscar
              </button>
            </form>
          </div>

          <div className="d-flex align-items-center">
            <Link href="/iniciar-sesion" className="btn btn-outline-danger ms-2">
              Iniciar Sesión
            </Link>
            <Link
              href="/crear-sesion"
              className="btn btn-danger ms-2"
              style={{ backgroundColor: "#e83e8c", borderColor: "#e83e8c" }}
            >
              Crear Cuenta
            </Link>
          </div>
        </div>
      </nav>

      {/* Navbar Inferior (visible en todas las páginas) */}
      <nav
        className="navbar navbar-expand border-top"
        style={{ backgroundColor: "#ffa6ef" }}
      >
        <div className="container-fluid justify-content-center overflow-auto">
          <ul className="navbar-nav align-items-center flex-row flex-wrap justify-content-center gap-1">
            {enlacesMenu.map((item) => {
              const activo = pathname === item.href;
              return (
                <li className="nav-item" key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link px-2 ${
                      activo ? "fw-bold" : "fw-semibold"
                    }`}
                    style={{
                      color: activo ? "#b02a65" : "#4a1530",
                      textDecoration: activo ? "underline" : "none",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="nav-item ms-lg-4">
              <Link className="btn btn-success btn-sm fw-bold" href="/carrito">
                <i className="bi bi-cart4 me-1"></i> Carrito
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}