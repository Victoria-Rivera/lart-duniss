import { apiFetch, guardarSesion } from "./api-client";

export interface CredencialesLogin {
  username?: string;
  email?: string;
  password: string;
}

export interface DatosRegistro {
  username: string;
  email: string;
  password: string;
  roles?: string[];
}

export interface RespuestaLogin {
  token?: string;
  jwt?: string;
  accessToken?: string;
  mensaje?: string;
  usuario?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ProductoFrontend {
  id: number | string;
  nombre: string;
  descripcion: string;
  categoria: string;
  precio_descuento?: number;
  precio_nuevo: number;
  stock: number;
  imagen: string;
}

export interface ItemCompraRequest {
  productoId: number | string;
  cantidad: number;
  precioUnitario?: number;
}

export interface PayloadCompra {
  items: ItemCompraRequest[];
  total?: number;
  metodoPago?: string;
  pedidoId?: number;
  montoPagado?: number;
}

export async function registrarUsuario(datos: DatosRegistro) {
  const payloadBackend = {
    nombreUsuario: datos.username.trim(),
    correo: datos.email.trim(),
    clave: datos.password,
    roles: datos.roles ?? ["CLIENTE"],
  };

  return apiFetch<Record<string, unknown>>(
    "/api/v1/usuarios/registrar",
    {
      method: "POST",
      body: JSON.stringify(payloadBackend),
    },
    false
  );
}

export async function loginUsuario(credenciales: CredencialesLogin) {
  const identificador = (credenciales.username ?? credenciales.email ?? "").trim();

  const payloadBackend = {
    nombreUsuario: identificador,
    correo: identificador,
    clave: credenciales.password,
  };

  const data = await apiFetch<RespuestaLogin>(
    "/api/v1/usuarios/login",
    {
      method: "POST",
      body: JSON.stringify(payloadBackend),
    },
    false
  );

  const token =
    (typeof data.token === "string" && data.token.trim()) ||
    (typeof data.jwt === "string" && data.jwt.trim()) ||
    (typeof data.accessToken === "string" && data.accessToken.trim()) ||
    (typeof data.mensaje === "string" && data.mensaje.trim()) ||
    undefined;

  if (!token) {
    throw new Error("El servidor no devolvió un token JWT válido.");
  }

  guardarSesion(token, data.usuario);
  return { token, data };
}

function normalizarProducto(item: Record<string, unknown>, idx: number): ProductoFrontend {
  const nombreRaw = String(item.nombre ?? item.titulo ?? item.name ?? "Producto");
  const nombreLower = nombreRaw.toLowerCase();

  const imagenesBase = [
    "/assets/img/Pasteleria_1.jpg",
    "/assets/img/Pasteleria_2.jpg",
    "/assets/img/Pasteleria_3.jpg",
    "/assets/img/Pasteleria_4.jpg",
  ];

  let imagenAsignada = imagenesBase[idx % imagenesBase.length];
  let categoriaAsignada = "Repostería";
  let descripcionAsignada = String(
    item.descripcion ?? item.description ?? "Producto artesanal L'Art Duniss"
  );

  if (nombreLower.includes("galleta") || nombreLower.includes("tres leches")) {
    imagenAsignada = "/assets/img/Pasteleria_1.jpg";
    categoriaAsignada = "Galletas";
    if (!item.descripcion) {
      descripcionAsignada = "Crujientes, con chispas de chocolate y decoradas a mano.";
    }
  } else if (nombreLower.includes("pops") || nombreLower.includes("brownie")) {
    imagenAsignada = "/assets/img/Pasteleria_2.jpg";
    categoriaAsignada = "Cake Popsicles";
    if (!item.descripcion) {
      descripcionAsignada = "Paletas de pastel cubiertas con chocolate.";
    }
  } else if (nombreLower.includes("cupcake") || nombreLower.includes("cheesecake")) {
    imagenAsignada = "/assets/img/Pasteleria_3.jpg";
    categoriaAsignada = "Cupcakes";
    if (!item.descripcion) {
      descripcionAsignada = "Esponjosos pastelitos con frosting artesanal.";
    }
  } else if (nombreLower.includes("box") || nombreLower.includes("surtido")) {
    imagenAsignada = "/assets/img/Pasteleria_4.jpg";
    categoriaAsignada = "Galletas";
    if (!item.descripcion) {
      descripcionAsignada = "Selección especial para compartir.";
    }
  }

  const categoriaRaw = item.categoria;
  if (typeof categoriaRaw === "string" && categoriaRaw.trim() && categoriaRaw !== "Repostería") {
    categoriaAsignada = categoriaRaw;
  } else if (categoriaRaw && typeof categoriaRaw === "object") {
    const catObj = categoriaRaw as Record<string, unknown>;
    const catNombre = String(catObj.nombre ?? catObj.titulo ?? "").trim();
    if (catNombre) categoriaAsignada = catNombre;
  }

  const precioRaw =
    item.precio ?? item.precio_nuevo ?? item.precioNuevo ?? item.price ?? 0;
  const stockRaw =
    item.stock ?? item.cantidad_disponible ?? item.cantidad ?? 0;

  const imagenBackend = String(
    item.imagen ?? item.imagenUrl ?? item.imagen_url ?? item.urlImagen ?? ""
  ).trim();

  const imagenFinal =
    imagenBackend && !imagenBackend.includes("placehold.co")
      ? imagenBackend
      : imagenAsignada;

  const precioFinal = Number(precioRaw) || 0;

  return {
    id: (item.id as number | string) ?? idx + 1,
    nombre: nombreRaw,
    descripcion: descripcionAsignada,
    categoria: categoriaAsignada,
    precio_descuento: precioFinal > 0 ? Math.round(precioFinal * 1.2) : undefined,
    precio_nuevo: precioFinal,
    stock: Number(stockRaw) || 0,
    imagen: imagenFinal,
  };
}

export async function obtenerProductos(): Promise<ProductoFrontend[]> {
  const data = await apiFetch<
    | Record<string, unknown>[]
    | {
        content?: Record<string, unknown>[];
        productos?: Record<string, unknown>[];
        _embedded?: Record<string, Record<string, unknown>[]>;
      }
  >("/api/v1/productos", { method: "GET" }, true);

  let lista: Record<string, unknown>[] = [];

  if (Array.isArray(data)) {
    lista = data;
  } else if (data && typeof data === "object") {
    if (Array.isArray(data.content)) {
      lista = data.content;
    } else if (Array.isArray(data.productos)) {
      lista = data.productos;
    } else if (data._embedded && typeof data._embedded === "object") {
      const primerGrupo = Object.values(data._embedded).find((val) =>
        Array.isArray(val)
      );
      if (Array.isArray(primerGrupo)) {
        lista = primerGrupo;
      }
    }
  }

  return lista.map((item, idx) => normalizarProducto(item, idx));
}

export async function obtenerProductoPorId(
  id: number | string
): Promise<ProductoFrontend> {
  const data = await apiFetch<Record<string, unknown>>(
    `/api/v1/productos/${id}`,
    { method: "GET" },
    true
  );

  return normalizarProducto(data, Number(id) ? Number(id) - 1 : 0);
}

export async function procesarCompra(payload: PayloadCompra | ItemCompraRequest[]) {
  const items = Array.isArray(payload) ? payload : payload.items;
  const totalCalculado = Array.isArray(payload)
    ? items.reduce(
        (acc, item) => acc + (item.precioUnitario ?? 0) * item.cantidad,
        0
      )
    : payload.total ??
      items.reduce(
        (acc, item) => acc + (item.precioUnitario ?? 0) * item.cantidad,
        0
      );

  if (!items || items.length === 0) {
    throw new Error("El carrito está vacío.");
  }

  const metodoRaw = Array.isArray(payload)
    ? "Webpay"
    : (payload.metodoPago ?? "Webpay");

  const metodoNormalizado =
    metodoRaw === "TARJETA"
      ? "Webpay"
      : metodoRaw === "TRANSFERENCIA"
      ? "Transferencia"
      : metodoRaw === "EFECTIVO"
      ? "Efectivo"
      : metodoRaw;

  const pedidoId = Array.isArray(payload) ? 1 : (payload.pedidoId ?? 1);
  const montoTotal = Number(totalCalculado) || 0;
  const montoPagado = Array.isArray(payload)
    ? montoTotal
    : (payload.montoPagado ?? montoTotal);

  const bodyPago = {
    pedidoId,
    montoTotal,
    montoPagado,
    metodoPago: metodoNormalizado,
    fechaPago: new Date().toISOString().slice(0, 10),
    estadoPago: "PENDIENTE",
  };

  return apiFetch<Record<string, unknown>>(
    "/api/v1/pagos",
    {
      method: "POST",
      body: JSON.stringify(bodyPago),
    },
    true
  );
}