import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import PedidosEspecialesPage from "../pedidos-especiales/page";
import { apiFetch } from "@/lib/api-client";

vi.mock("@/lib/api-client", () => ({
  apiFetch: vi.fn(),
}));

describe("PedidosEspecialesPage (Pedidos Especiales y Eventos)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renderiza el formulario de pedidos especiales correctamente", () => {
    render(<PedidosEspecialesPage />);

    expect(
      screen.getByRole("heading", { name: /pedidos especiales y eventos/i })
    ).toBeTruthy();
    expect(screen.getByText(/tu nombre/i)).toBeTruthy();
    expect(screen.getByText(/correo electrónico/i)).toBeTruthy();
    expect(screen.getByText(/tipo de evento/i)).toBeTruthy();
    expect(screen.getByText(/fecha estimada de entrega/i)).toBeTruthy();
    expect(screen.getByText(/sabores, porciones o detalles/i)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /solicitar pedido especial/i })
    ).toBeTruthy();
  });

  it("envía el pedido especial a /api/v1/notificaciones, muestra confirmación y limpia el formulario", async () => {
    vi.mocked(apiFetch).mockResolvedValueOnce({ id: 50 } as never);

    const { container } = render(<PedidosEspecialesPage />);

    const inputNombre = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const inputCorreo = container.querySelector(
      'input[type="email"]'
    ) as HTMLInputElement;
    const selectEvento = container.querySelector("select") as HTMLSelectElement;
    const inputFecha = container.querySelector(
      'input[type="date"]'
    ) as HTMLInputElement;
    const textareaDetalle = container.querySelector(
      "textarea"
    ) as HTMLTextAreaElement;
    const botonEnviar = screen.getByRole("button", {
      name: /solicitar pedido especial/i,
    });

    fireEvent.change(inputNombre, { target: { value: "Victoria Rivera" } });
    fireEvent.change(inputCorreo, {
      target: { value: "  victoria@lartduniss.cl  " },
    });
    fireEvent.change(selectEvento, {
      target: { value: "Matrimonio / Aniversario" },
    });
    fireEvent.change(inputFecha, { target: { value: "2026-12-20" } });
    fireEvent.change(textareaDetalle, {
      target: { value: "Torta tres leches para 30 personas" },
    });
    fireEvent.click(botonEnviar);

    await waitFor(() => {
      expect(apiFetch).toHaveBeenCalledTimes(1);

      const [ruta, opciones] = vi.mocked(apiFetch).mock.calls[0];
      expect(ruta).toBe("/api/v1/notificaciones");
      expect(opciones?.method).toBe("POST");

      const body = JSON.parse(opciones?.body as string);
      expect(body.destinatario).toBe("victoria@lartduniss.cl");
      expect(body.tipo).toBe("Pedido Especial");
      expect(body.mensaje).toBe(
        "[Pedido Especial - Matrimonio / Aniversario] Cliente: Victoria Rivera (victoria@lartduniss.cl) | Fecha entrega: 2026-12-20 | Detalle: Torta tres leches para 30 personas"
      );
      expect(body.fechaEnvio).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);

      expect(
        screen.getByText(
          /¡solicitud de pedido especial enviada! te contactaremos pronto\./i
        )
      ).toBeTruthy();

      expect(inputNombre.value).toBe("");
      expect(inputCorreo.value).toBe("");
      expect(selectEvento.value).toBe("Cumpleaños");
      expect(inputFecha.value).toBe("");
      expect(textareaDetalle.value).toBe("");
    });
  });

  it("muestra alerta de error y enlace a iniciar sesión si apiFetch falla", async () => {
    vi.mocked(apiFetch).mockRejectedValueOnce(
      new Error("Token expirado o no autorizado")
    );

    const { container } = render(<PedidosEspecialesPage />);

    const inputNombre = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const inputCorreo = container.querySelector(
      'input[type="email"]'
    ) as HTMLInputElement;
    const inputFecha = container.querySelector(
      'input[type="date"]'
    ) as HTMLInputElement;
    const textareaDetalle = container.querySelector(
      "textarea"
    ) as HTMLTextAreaElement;
    const botonEnviar = screen.getByRole("button", {
      name: /solicitar pedido especial/i,
    });

    fireEvent.change(inputNombre, { target: { value: "Cliente Prueba" } });
    fireEvent.change(inputCorreo, { target: { value: "cliente@correo.cl" } });
    fireEvent.change(inputFecha, { target: { value: "2026-12-15" } });
    fireEvent.change(textareaDetalle, { target: { value: "Cupcakes surtidos" } });
    fireEvent.click(botonEnviar);

    await waitFor(() => {
      expect(
        screen.getByText("Token expirado o no autorizado")
      ).toBeTruthy();
      expect(
        screen.getByRole("link", { name: /iniciar sesión/i })
      ).toBeTruthy();
    });
  });
});