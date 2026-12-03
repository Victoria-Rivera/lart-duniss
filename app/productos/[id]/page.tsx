"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  obtenerProductoPorId,
  type ProductoFrontend,
} from "@/lib/servicios-api";
import BotonAgregarCarrito from "@/app/components/botonAgregarCarrito";

export default function ProductoDinamicoPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [producto, setProducto] = useState<ProductoFrontend | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    setCargando(true);
    setError("");

    obtenerProductoPorId(id)
      .then((data) => setProducto(data))
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "No se pudo cargar el producto."
        )
      )
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return (
      <div
        className="d-flex justify-content-center align-items-center py-5"
        style={{ backgroundColor: "#fff5f8", minHeight: "100%" }}
      >
        <p className="fw-semibold mb-0" style={{ color: "#b02a65" }}>
          Cargando producto desde el servidor...
        </p>
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div
        className="py-5"
        style={{ backgroundColor: "#fff5f8", minHeight: "100%" }}
      >
        <div className="container my-4 text-center">
          <div
            className="card p-4 mx-auto"
            style={{
              maxWidth: "560px",
              backgroundColor: "#ffffff",
              border: "1px solid #f8d7da",
              borderRadius: "15px",
            }}
          >
            <h2 className="fw-bold text-danger">Producto no encontrado</h2>
            <p className="text-muted">
              {error || `No se pudo cargar el producto #${id}.`}
            </p>
            <p className="small text-secondary">
              Asegúrate de haber iniciado sesión y de tener el API Gateway
              corriendo en el puerto 9090.
            </p>
            <div className="d-flex justify-content-center gap-2 mt-2">
              <Link href="/iniciar-sesion" className="btn btn-outline-danger">
                Iniciar Sesión
              </Link>
              <Link
                href="/categorias"
                className="btn btn-primary"
                style={{ backgroundColor: "#e83e8c", borderColor: "#e83e8c" }}
              >
                Volver a Categorías
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#fff5f8",
        minHeight: "100%",
        padding: "3rem 0",
      }}
    >
      <div className="container">
        <div
          className="card p-4 card-producto"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #f8d7da",
            boxShadow: "0 4px 12px rgba(214, 51, 132, 0.08)",
            borderRadius: "15px",
            cursor: "default",
          }}
        >
          <div className="row align-items-center g-4">
            <div className="col-md-6 text-center">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="img-fluid rounded"
                style={{ maxHeight: "380px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-6">
              <span className="badge bg-light text-dark mb-2">
                {producto.categoria}
              </span>
              <h1 className="fw-bold" style={{ color: "#b02a65" }}>
                {producto.nombre}
              </h1>
              {typeof producto.precio_descuento === "number" &&
                producto.precio_descuento > producto.precio_nuevo && (
                  <div className="text-muted text-decoration-line-through">
                    ${producto.precio_descuento.toLocaleString("es-CL")}
                  </div>
                )}
              <div className="fs-3 fw-bold mb-2" style={{ color: "#d63384" }}>
                ${producto.precio_nuevo.toLocaleString("es-CL")}
              </div>
              <p className="mb-3">
                <strong>¿Hay en stock?:</strong>{" "}
                {producto.stock > 0
                  ? `Sí (${producto.stock} disponibles)`
                  : "No"}
              </p>
              <p className="text-secondary mb-4">{producto.descripcion}</p>

              <div className="d-flex flex-wrap align-items-center gap-2">
                <BotonAgregarCarrito producto={producto} />
                <Link href="/categorias" className="btn btn-outline-danger">
                  Volver a Categorías
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}