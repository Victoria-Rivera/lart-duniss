import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import ContactoPage from "../contacto/page";
import { apiFetch } from "@/lib/api-client";

vi.mock("@/lib/api-client", () => ({
  apiFetch: vi.fn(),
}));

describe("ContactoPage (Contacto y Opiniones)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renderiza el formulario de contacto y opiniones correctamente", () => {
    render(<ContactoPage />);

    expect(
      screen.getByRole("heading", { name: "Contacto y Opiniones" })
    ).toBeTruthy();
    expect(screen.getByText("ID Producto")).toBeTruthy();
    expect(screen.getByText("ID Cliente")).toBeTruthy();
    expect(screen.getByText("Calificación")).toBeTruthy();
    expect(screen.getByText("Mensaje / Opinión")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Enviar Mensaje" })
    ).toBeTruthy();
  });

  it("envía la opinión a /api/v1/opiniones, muestra confirmación y limpia el comentario", async () => {
    vi.mocked(apiFetch).mockResolvedValueOnce({ id: 10 } as never);

    const { container } = render(<ContactoPage />);

    const inputsNumero = container.querySelectorAll('input[type="number"]');
    const inputProductoId = inputsNumero[0] as HTMLInputElement;
    const inputClienteId = inputsNumero[1] as HTMLInputElement;
    const selectCalificacion = container.querySelector(
      "select"
    ) as HTMLSelectElement;
    const textareaComentario = container.querySelector(
      "textarea"
    ) as HTMLTextAreaElement;
    const botonEnviar = screen.getByRole("button", {
      name: /enviar mensaje/i,
    });

    fireEvent.change(inputProductoId, { target: { value: "3" } });
    fireEvent.change(inputClienteId, { target: { value: "7" } });
    fireEvent.change(selectCalificacion, { target: { value: "4" } });
    fireEvent.change(textareaComentario, {
      target: { value: "  Muy buena torta y entrega puntual  " },
    });
    fireEvent.click(botonEnviar);

    await waitFor(() => {
      expect(apiFetch).toHaveBeenCalledWith("/api/v1/opiniones", {
        method: "POST",
        body: JSON.stringify({
          productoId: 3,
          clienteId: 7,
          calificacion: 4,
          comentario: "Muy buena torta y entrega puntual",
        }),
      });
      expect(
        screen.getByText(
          /¡gracias por escribirnos! tu opinión fue registrada\./i
        )
      ).toBeTruthy();
      expect(textareaComentario.value).toBe("");
      expect(selectCalificacion.value).toBe("5");
    });
  });

  it("muestra alerta de error y enlace a iniciar sesión si apiFetch falla", async () => {
    vi.mocked(apiFetch).mockRejectedValueOnce(
      new Error("Debes iniciar sesión para opinar")
    );

    const { container } = render(<ContactoPage />);

    const textareaComentario = container.querySelector(
      "textarea"
    ) as HTMLTextAreaElement;
    const botonEnviar = screen.getByRole("button", {
      name: /enviar mensaje/i,
    });

    fireEvent.change(textareaComentario, {
      target: { value: "Probando envío sin sesión" },
    });
    fireEvent.click(botonEnviar);

    await waitFor(() => {
      expect(
        screen.getByText("Debes iniciar sesión para opinar")
      ).toBeTruthy();
      expect(
        screen.getByRole("link", { name: /ir a iniciar sesión/i })
      ).toBeTruthy();
    });
  });
});