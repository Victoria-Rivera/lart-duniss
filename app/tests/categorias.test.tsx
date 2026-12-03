import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import CategoriasPage from "../categorias/page";
import {
  obtenerProductos,
  type ProductoFrontend,
} from "@/lib/servicios-api";

vi.mock("@/lib/servicios-api", () => ({
  obtenerProductos: vi.fn(),
}));

const productosMock: ProductoFrontend[] = [
  {
    id: 1,
    nombre: "Torta Tres Leches",
    descripcion: "Bizcocho húmedo con merengue",
    categoria: "Tortas",
    precio_nuevo: 15000,
    stock: 5,
    imagen: "/img/torta.jpg",
  },
  {
    id: 2,
    nombre: "Galletas Chispas",
    descripcion: "Crujientes con chocolate",
    categoria: "Galletas",
    precio_nuevo: 4200,
    stock: 3,
    imagen: "/img/galletas.jpg",
  },
  {
    id: 3,
    nombre: "Cupcake Red Velvet",
    descripcion: "Con frosting de queso crema",
    categoria: "Cupcakes",
    precio_nuevo: 3500,
    stock: 0,
    imagen: "/img/cupcake.jpg",
  },
];

describe("CategoriasPage (Catálogo de Repostería)", () => {
  let store: Record<string, string>;

  beforeEach(() => {
    vi.clearAllMocks();
    store = {};
    vi.stubGlobal("localStorage", {
      getItem: vi.fn((key: string) => store[key] ?? null),
      setItem: vi.fn((key: string, value: string) => {
        store[key] = value;
      }),
      removeItem: vi.fn((key: string) => {
        delete store[key];
      }),
      clear: vi.fn(() => {
        store = {};
      }),
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("muestra el listado de productos cuando obtenerProductos responde correctamente", async () => {
    vi.mocked(obtenerProductos).mockResolvedValueOnce(productosMock);

    render(<CategoriasPage />);

    expect(
      screen.getByText(/cargando productos desde el backend/i)
    ).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByText("Torta Tres Leches")).toBeTruthy();
      expect(screen.getByText("Galletas Chispas")).toBeTruthy();
      expect(screen.getByText("Cupcake Red Velvet")).toBeTruthy();
    });

    const botonAgotado = screen.getByRole("button", { name: "Agotado" });
    expect((botonAgotado as HTMLButtonElement).disabled).toBe(true);
  });

  it("filtra los productos al seleccionar una categoría específica", async () => {
    vi.mocked(obtenerProductos).mockResolvedValueOnce(productosMock);

    render(<CategoriasPage />);

    await waitFor(() => {
      expect(screen.getByText("Torta Tres Leches")).toBeTruthy();
    });

    const botonGalletas = screen.getByRole("button", { name: "Galletas" });
    fireEvent.click(botonGalletas);

    expect(screen.getByText("Galletas Chispas")).toBeTruthy();
    expect(screen.queryByText("Torta Tres Leches")).toBeNull();
    expect(screen.queryByText("Cupcake Red Velvet")).toBeNull();
  });

  it("añade un producto disponible al localStorage y muestra confirmación", async () => {
    vi.mocked(obtenerProductos).mockResolvedValueOnce(productosMock);

    render(<CategoriasPage />);

    await waitFor(() => {
      expect(screen.getByText("Torta Tres Leches")).toBeTruthy();
    });

    const botonesAnadir = screen.getAllByRole("button", { name: "Añadir" });
    fireEvent.click(botonesAnadir[0]);

    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    const guardado = JSON.parse(store["cart"]);
    expect(guardado).toHaveLength(1);
    expect(guardado[0].nombre).toBe("Torta Tres Leches");
    expect(guardado[0].quantity).toBe(1);

    expect(
      screen.getByText(/"Torta Tres Leches" agregado al carrito\./i)
    ).toBeTruthy();
  });

  it("muestra una alerta de error cuando falla la carga de productos", async () => {
    vi.mocked(obtenerProductos).mockRejectedValueOnce(
      new Error("Error de conexión con productos")
    );

    render(<CategoriasPage />);

    await waitFor(() => {
      expect(
        screen.getByText("Error de conexión con productos")
      ).toBeTruthy();
      expect(
        screen.getByText(/iniciar sesión para obtener token/i)
      ).toBeTruthy();
    });
  });
});