import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import ComprarPage from "../comprar/page";
import { procesarCompra } from "@/lib/servicios-api";
import { obtenerSesionActual } from "@/lib/api-client";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("@/lib/servicios-api", () => ({
  procesarCompra: vi.fn(),
}));

vi.mock("@/lib/api-client", () => ({
  obtenerSesionActual: vi.fn(),
}));

describe("ComprarPage (Finalizar Compra)", () => {
  let store: Record<string, string>;

  beforeEach(() => {
    vi.clearAllMocks();
    store = {};

    vi.mocked(obtenerSesionActual).mockReturnValue({
      autenticado: true,
      token: "jwt-valido",
      username: "victoria",
      roles: ["CLIENTE"],
    } as never);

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

  it("redirige a /iniciar-sesion si el usuario no está autenticado", async () => {
    vi.mocked(obtenerSesionActual).mockReturnValueOnce({
      autenticado: false,
      token: null,
      username: null,
      roles: [],
    } as never);

    render(<ComprarPage />);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/iniciar-sesion");
    });
  });

  it("muestra aviso de carrito vacío cuando no hay productos guardados", async () => {
    render(<ComprarPage />);

    await waitFor(() => {
      expect(
        screen.getByText(/tu carrito está vacío\. agrega productos antes de comprar\./i)
      ).toBeTruthy();
      expect(screen.getByRole("link", { name: /ir a categorías/i })).toBeTruthy();
    });
  });

  it("procesa la compra, limpia el carrito y redirige a /comprar-ok si tiene éxito", async () => {
    store["cart"] = JSON.stringify([
      {
        id: 1,
        nombre: "Torta Tres Leches",
        precio_nuevo: 15000,
        stock: 5,
        quantity: 2,
      },
    ]);

    vi.mocked(procesarCompra).mockResolvedValueOnce({ ok: true } as never);

    const { container } = render(<ComprarPage />);

    await waitFor(() => {
      expect(screen.getByText(/torta tres leches x2/i)).toBeTruthy();
    });

    const inputDireccion = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const selectMetodo = container.querySelector("select") as HTMLSelectElement;
    const botonConfirmar = screen.getByRole("button", {
      name: /confirmar compra/i,
    });

    fireEvent.change(inputDireccion, {
      target: { value: "Av. Pajaritos 1234, Maipú" },
    });
    fireEvent.change(selectMetodo, { target: { value: "TRANSFERENCIA" } });
    fireEvent.click(botonConfirmar);

    await waitFor(() => {
      expect(procesarCompra).toHaveBeenCalledWith({
        total: 30000,
        metodoPago: "TRANSFERENCIA",
        items: [
          {
            productoId: 1,
            cantidad: 2,
            precioUnitario: 15000,
          },
        ],
      });
      expect(localStorage.removeItem).toHaveBeenCalledWith("cart");
      expect(mockPush).toHaveBeenCalledWith("/comprar-ok");
    });
  });

  it("guarda ultimoErrorCompra y redirige a /comprar-error si procesarCompra falla", async () => {
    store["cart"] = JSON.stringify([
      {
        id: 2,
        nombre: "Galletas Chispas",
        precio_nuevo: 4200,
        stock: 4,
        quantity: 1,
      },
    ]);

    vi.mocked(procesarCompra).mockRejectedValueOnce(
      new Error("Saldo insuficiente en pago")
    );

    const { container } = render(<ComprarPage />);

    await waitFor(() => {
      expect(screen.getByText(/galletas chispas x1/i)).toBeTruthy();
    });

    const inputDireccion = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const botonConfirmar = screen.getByRole("button", {
      name: /confirmar compra/i,
    });

    fireEvent.change(inputDireccion, { target: { value: "Calle Falsa 123" } });
    fireEvent.click(botonConfirmar);

    await waitFor(() => {
      expect(store["ultimoErrorCompra"]).toBe("Saldo insuficiente en pago");
      expect(mockPush).toHaveBeenCalledWith("/comprar-error");
    });
  });
});