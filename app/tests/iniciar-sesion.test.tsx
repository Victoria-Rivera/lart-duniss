import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import IniciarSesionPage from "../iniciar-sesion/page";
import { loginUsuario } from "../../lib/servicios-api";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("../../lib/servicios-api", () => ({
  loginUsuario: vi.fn(),
}));

describe("IniciarSesionPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renderiza el formulario de inicio de sesión correctamente", () => {
    render(<IniciarSesionPage />);

    expect(
      screen.getByRole("heading", { name: /iniciar sesión/i })
    ).toBeTruthy();
    expect(screen.getByText(/usuario o correo/i)).toBeTruthy();
    expect(screen.getByText(/contraseña/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /ingresar/i })).toBeTruthy();
  });

  it("envía credenciales y redirige a /categorias cuando el login es exitoso", async () => {
    vi.mocked(loginUsuario).mockResolvedValueOnce({ token: "jwt-demo" } as never);

    const { container } = render(<IniciarSesionPage />);

    const inputUsuario = container.querySelector('input[type="text"]') as HTMLInputElement;
    const inputPassword = container.querySelector('input[type="password"]') as HTMLInputElement;
    const botonIngresar = screen.getByRole("button", { name: /ingresar/i });

    fireEvent.change(inputUsuario, { target: { value: "victoria@lartduniss.cl" } });
    fireEvent.change(inputPassword, { target: { value: "123456" } });
    fireEvent.click(botonIngresar);

    await waitFor(() => {
      expect(loginUsuario).toHaveBeenCalledWith({
        username: "victoria@lartduniss.cl",
        email: "victoria@lartduniss.cl",
        password: "123456",
      });
      expect(mockPush).toHaveBeenCalledWith("/categorias");
    });
  });

  it("muestra un mensaje de error cuando loginUsuario falla", async () => {
    vi.mocked(loginUsuario).mockRejectedValueOnce(
      new Error("Credenciales inválidas")
    );

    const { container } = render(<IniciarSesionPage />);

    const inputUsuario = container.querySelector('input[type="text"]') as HTMLInputElement;
    const inputPassword = container.querySelector('input[type="password"]') as HTMLInputElement;
    const botonIngresar = screen.getByRole("button", { name: /ingresar/i });

    fireEvent.change(inputUsuario, { target: { value: "usuario_malo" } });
    fireEvent.change(inputPassword, { target: { value: "clave_mala" } });
    fireEvent.click(botonIngresar);

    await waitFor(() => {
      expect(screen.getByText("Credenciales inválidas")).toBeTruthy();
      expect(mockPush).not.toHaveBeenCalled();
    });
  });
});