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
  precio_nuevo: number;
  stock: number;
  imagen: string;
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
  const categoriaRaw = item.categoria;
  let categoriaNombre = "Repostería";
  if (typeof categoriaRaw === "string" && categoriaRaw.trim()) {
    categoriaNombre = categoriaRaw;
  } else if (categoriaRaw && typeof categoriaRaw === "object") {
    const catObj = categoriaRaw as Record<string, unknown>;
    categoriaNombre = String(catObj.nombre ?? catObj.titulo ?? "Repostería");
  }

  const precioRaw =
    item.precio ?? item.precio_nuevo ?? item.precioNuevo ?? item.price ?? 0;
  const stockRaw =
    item.stock ?? item.cantidad_disponible ?? item.cantidad ?? 0;

  return {
    id: (item.id as number | string) ?? idx + 1,
    nombre: String(item.nombre ?? item.titulo ?? item.name ?? "Producto"),
    descripcion: String(
      item.descripcion ?? item.description ?? "Producto artesanal L'Art Duniss"
    ),
    categoria: categoriaNombre,
    precio_nuevo: Number(precioRaw) || 0,
    stock: Number(stockRaw) || 0,
    imagen: String(
      item.imagen ??
        item.imagenUrl ??
        item.imagen_url ??
        item.urlImagen ??
        "https://placehold.co/600x400/fff5f8/b02a65?text=L'Art+Duniss"
    ),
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