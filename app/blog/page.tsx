import Link from "next/link";

interface ArticuloBlog {
  id: number;
  titulo: string;
  resumen: string;
  imagen: string;
  alt: string;
  href: string;
}

const articulos: ArticuloBlog[] = [
  {
    id: 1,
    titulo: "Secretos para unas Galletas Perfectas",
    resumen:
      "Aprende cómo lograr una textura crujiente por fuera y suave por dentro con nuestros tips de horneado.",
    imagen: "/assets/img/Pasteleria_1.jpg",
    alt: "Galletas Artesanales",
    href: "/blog-items",
  },
  {
    id: 2,
    titulo: "El Arte de los Cake Popsicles",
    resumen:
      "Todo sobre la combinación perfecta de bizcocho y chocolate belga en un formato divertido.",
    imagen: "/assets/img/Pasteleria_2.jpg",
    alt: "Cake Popsicles",
    href: "/blog-items",
  },
  {
    id: 3,
    titulo: "Tips de Decoración con Frosting",
    resumen:
      "Técnicas sencillas para lograr copetes profesionales y coloridos en tus cupcakes caseros.",
    imagen: "/assets/img/Pasteleria_3.jpg",
    alt: "Decoración de Cupcakes",
    href: "/blog-items",
  },
];

export default function Blog() {
  return (
    <div
      style={{
        backgroundColor: "#fff5f8",
        minHeight: "100%",
        paddingBottom: "3rem",
      }}
    >
      {/* Sección de Blogs / Artículos de Repostería */}
      <section id="categorias" className="py-5">
        <div className="container">
          <h2 className="mb-4 text-center fw-bold" style={{ color: "#b02a65" }}>
            Blog y Consejos Dulces
          </h2>
          <p className="text-center text-muted mb-5">
            Descubre tips de repostería, recetas exclusivas y novedades de
            Lart_duniss.
          </p>

          <div className="row g-4">
            {articulos.map((articulo) => (
              <div className="col-md-4" key={articulo.id}>
                <div
                  className="card h-100 card-producto"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #f8d7da",
                    boxShadow: "0 4px 10px rgba(214, 51, 132, 0.06)",
                    borderRadius: "15px",
                  }}
                >
                  <img
                    src={articulo.imagen}
                    className="card-img-top"
                    alt={articulo.alt}
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      borderTopLeftRadius: "15px",
                      borderTopRightRadius: "15px",
                    }}
                  />
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h5
                        className="card-title fw-bold"
                        style={{ color: "#b02a65" }}
                      >
                        {articulo.titulo}
                      </h5>
                      <p className="card-text text-secondary">
                        {articulo.resumen}
                      </p>
                    </div>
                    <Link
                      href={articulo.href}
                      className="btn btn-primary mt-3"
                      style={{
                        backgroundColor: "#e83e8c",
                        borderColor: "#e83e8c",
                      }}
                    >
                      Leer más
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}