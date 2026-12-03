import Link from "next/link";

interface IntegranteEquipo {
  id: number;
  cargo: string;
  subtitulo: string;
  descripcion: string;
  imagen: string;
  alt: string;
}

const equipoBlog: IntegranteEquipo[] = [
  {
    id: 1,
    cargo: "Fundadora & Chef Pastelera",
    subtitulo: "Lart_duniss",
    descripcion:
      "Especialista en decoración con glaseado real y diseño de personajes temáticos.",
    imagen: "/assets/img/pepe.png",
    alt: "Repostera",
  },
  {
    id: 2,
    cargo: "Especialista en Choco-Arte",
    subtitulo: "Creativa de Cake Pops",
    descripcion:
      "Encargada de las paletas de pastel decoradas y combinación de sabores finos.",
    imagen: "/assets/img/kinito.png",
    alt: "Diseño",
  },
  {
    id: 3,
    cargo: "Gestión & Pedidos",
    subtitulo: "Atención al Cliente",
    descripcion:
      "Coordinación de cotizaciones especiales y logística de envíos para eventos.",
    imagen: "/assets/img/orko.png",
    alt: "Atención",
  },
];

export default function BlogItems() {
  return (
    <div
      style={{
        backgroundColor: "#fff5f8",
        minHeight: "100%",
        paddingBottom: "3rem",
      }}
    >
      {/* Contenido del Artículo del Blog */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <nav aria-label="breadcrumb" className="mb-3">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link href="/" className="text-decoration-none text-danger">
                    Inicio
                  </Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href="/blog" className="text-decoration-none text-danger">
                    Blog
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Historia de Lart_duniss
                </li>
              </ol>
            </nav>

            <div
              className="card p-2 p-md-4"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #f8d7da",
                boxShadow: "0 4px 12px rgba(214, 51, 132, 0.08)",
                borderRadius: "15px",
              }}
            >
              <img
                src="/assets/img/Pasteleria_6.jpg"
                className="card-img-top"
                alt="Repostería Artesanal Lart_duniss"
                style={{
                  maxHeight: "380px",
                  objectFit: "cover",
                  borderTopLeftRadius: "15px",
                  borderTopRightRadius: "15px",
                }}
              />
              <div className="card-body p-md-4">
                <h2
                  className="card-title text-center mb-4 fw-bold"
                  style={{ color: "#b02a65" }}
                >
                  🧁 Historia de Lart_duniss: El Arte de Crear Momentos Dulces
                </h2>

                <h4 className="mb-2 fw-bold" style={{ color: "#b02a65" }}>
                  El Origen de un Sueño 🍓
                </h4>
                <p
                  className="card-text"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  <strong>Lart_duniss</strong> nació de la pasión por transformar
                  la repostería tradicional en piezas de arte comestibles. Lo que
                  comenzó como un pequeño proyecto casero horneando detalles
                  personalizados para amigos y familiares, rápidamente se
                  convirtió en un taller de repostería artesanal reconocido por
                  su dedicación, creatividad y sabores únicos.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#b02a65" }}>
                  Innovación y Diseños Temáticos 🎨
                </h4>
                <p
                  className="card-text"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Nuestra especialidad abarca desde galletas glaseadas a mano
                  inspiradas en personajes icónicos y fechas especiales, hasta
                  elegantes <em>cake popsicles</em> bañados en fino chocolate
                  belga y cajas de cupcakes decoradas para momentos
                  inolvidables como aniversarios, graduaciones y fiestas
                  temáticas. Cada producto es elaborado de forma artesanal
                  cuidando el más mínimo detalle visual y gustativo.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#b02a65" }}>
                  Nuestra Misión
                </h4>
                <p
                  className="card-text"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Endulzar las celebraciones de nuestros clientes mediante
                  creaciones artesanales de máxima calidad, combinando
                  ingredientes seleccionados con un diseño visualmente
                  deslumbrante que convierta cada bocado en un recuerdo especial.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#b02a65" }}>
                  Nuestra Visión
                </h4>
                <p
                  className="card-text"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Posicionarnos como la repostería artesanal y personalizada de
                  referencia, destacando por nuestra constante innovación en
                  técnicas de decoración, atención cercana y entregas de alta
                  repostería a pedido.
                </p>

                <hr className="my-5" style={{ borderColor: "#f8d7da" }} />

                {/* Sección de Integrantes del Equipo / Reposteras */}
                <h3
                  className="text-center mb-4 fw-bold"
                  style={{ color: "#b02a65" }}
                >
                  El Equipo Detrás de la Magia
                </h3>
                <div className="text-center">
                  <div className="row g-4">
                    {equipoBlog.map((integrante) => (
                      <div className="col-md-4" key={integrante.id}>
                        <img
                          src={integrante.imagen}
                          className="rounded-circle object-fit-cover shadow-sm mb-3"
                          width={130}
                          height={130}
                          alt={integrante.alt}
                          style={{ border: "3px solid #f8d7da" }}
                        />
                        <h4
                          className="fs-5 mb-1 fw-bold"
                          style={{ color: "#b02a65" }}
                        >
                          {integrante.cargo}
                        </h4>
                        <small
                          className="d-block mb-2 fw-semibold"
                          style={{ color: "#e83e8c" }}
                        >
                          {integrante.subtitulo}
                        </small>
                        <p className="small text-secondary">
                          {integrante.descripcion}
                        </p>
                        <div className="d-flex justify-content-center">
                          <Link
                            href="/contacto"
                            className="btn btn-outline-danger btn-sm"
                          >
                            <i className="bi bi-instagram"></i>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}