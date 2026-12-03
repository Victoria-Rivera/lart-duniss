"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  cerrarSesion,
  obtenerSesionActual,
  type SesionActiva,
} from "@/lib/api-client";

export default function BarraSesion() {
  const router = useRouter();
  const pathname = usePathname();
  const [sesion, setSesion] = useState<SesionActiva>({
    autenticado: false,
    username: "",
    rol: "",
  });

  useEffect(() => {
    setSesion(obtenerSesionActual());
  }, [pathname]);

  const handleCerrarSesion = () => {
    cerrarSesion();
    setSesion({ autenticado: false, username: "", rol: "" });
    router.push("/iniciar-sesion");
  };

  return (
    <div
      className="py-1 px-4 d-flex justify-content-end align-items-center gap-3 small"
      style={{ backgroundColor: "#b02a65", color: "#ffffff" }}
    >
      {sesion.autenticado ? (
        <>
          <span>
            Sesión activa: <strong>{sesion.username}</strong> ({sesion.rol})
          </span>

          {sesion.rol.includes("ADMIN") && (
            <span className="badge bg-warning text-dark">
              Panel Admin habilitado
            </span>
          )}

          <Link
            href="/pedidos-especiales"
            className="text-white text-decoration-underline"
          >
            Mis Pedidos Especiales
          </Link>

          <button
            type="button"
            onClick={handleCerrarSesion}
            className="btn btn-sm btn-light py-0 px-2 fw-semibold"
            style={{ color: "#b02a65", fontSize: "0.78rem" }}
          >
            Cerrar Sesión
          </button>
        </>
      ) : (
        <span>Modo visitante • Inicia sesión para comprar</span>
      )}
    </div>
  );
}