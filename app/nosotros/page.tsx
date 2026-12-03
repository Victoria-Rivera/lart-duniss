export default function Nosotros() {
  return (
    <div
      style={{
        backgroundColor: "#fff5f8",
        minHeight: "100%",
        paddingBottom: "3rem",
      }}
    >
      {/* Contenido Principal */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-9">
            <div
              className="card"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #f8d7da",
                boxShadow: "0 4px 12px rgba(214, 51, 132, 0.08)",
                borderRadius: "15px",
              }}
            >
              <img
                src="/assets/img/Banner.jpg"
                className="card-img-top"
                alt="Repostería Lart_duniss"
                style={{
                  borderTopLeftRadius: "15px",
                  borderTopRightRadius: "15px",
                  maxHeight: "350px",
                  objectFit: "cover",
                }}
              />
              <div className="card-body p-4 p-md-5">
                <h2
                  className="card-title text-center mb-4 fw-bold"
                  style={{ color: "#b02a65" }}
                >
                  Historia de Lart_duniss
                </h2>

                <h4 className="mb-2 fw-bold" style={{ color: "#e83e8c" }}>
                  Un Sueño Hecho Dulce ✨
                </h4>
                <p
                  className="card-text mb-4"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Lart_duniss nació como una iniciativa enfocada en transformar la
                  repostería tradicional en piezas de arte comestibles y
                  personalizadas. Desde nuestros primeros pedidos de galletas
                  decoradas a mano y cupcakes temáticos, nos hemos dedicado a
                  crear momentos inolvidables para cada uno de nuestros clientes.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#e83e8c" }}>
                  Pasión por el Detalle y el Sabor
                </h4>
                <p
                  className="card-text mb-4"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Cada galleta, cake popsicle y cupcake es preparado de forma
                  artesanal utilizando ingredientes de la más alta calidad. Nos
                  especializamos en adaptar nuestros diseños a las ideas,
                  personajes y temáticas elegidas por nuestros clientes,
                  garantizando productos únicos y deliciosos.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#e83e8c" }}>
                  Misión
                </h4>
                <p
                  className="card-text mb-4"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Nuestra misión es endulzar las celebraciones de nuestros
                  clientes a través de productos de repostería creativa de alta
                  calidad, destacando por un diseño personalizado minucioso, un
                  sabor excepcional y una atención cálida e individualizada.
                </p>

                <h4 className="mb-2 fw-bold" style={{ color: "#e83e8c" }}>
                  Visión
                </h4>
                <p
                  className="card-text"
                  style={{ color: "#495057", lineHeight: 1.7 }}
                >
                  Aspiramos a consolidarnos como una tienda de repostería
                  artesanal y personalizada de referencia local, reconocida por la
                  innovación en nuestros diseños decorativos y la constante
                  satisfacción de nuestra comunidad.
                </p>

                <hr className="my-5" style={{ borderColor: "#f8d7da" }} />

                {/* Sección del Equipo */}
                <h3
                  className="text-center mb-4 fw-bold"
                  style={{ color: "#b02a65" }}
                >
                  Nuestro Equipo Creador
                </h3>
                <div className="row text-center justify-content-center g-4">
                  <div className="col-md-4">
                    <img
                      src="/assets/img/pedro.png"
                      className="rounded-circle mb-3"
                      width={130}
                      height={130}
                      alt="Integrante"
                      style={{
                        objectFit: "cover",
                        border: "3px solid #b02a65",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                      }}
                    />
                    <h5 className="fw-bold mb-1" style={{ color: "#b02a65" }}>
                      Victoria
                    </h5>
                    <small
                      className="d-block mb-2"
                      style={{ color: "#e83e8c" }}
                    >
                      <strong>Desarrolladora Frontend &amp; Diseñadora</strong>
                    </small>
                    <p className="small text-muted">
                      Estudiante de Ingeniería en Informática en Duoc UC.
                    </p>
                    <div className="d-flex justify-content-center gap-2">
                      <a
                        href="https://github.com/Victoria-Rivera"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark btn-sm"
                      >
                        <i className="bi bi-github"></i>
                      </a>
                    </div>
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