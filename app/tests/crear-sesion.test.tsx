import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import CrearSesionPage from "../crear-sesion/page";
import { registrarUsuario } from "@/lib/servicios-api";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("@/lib/servicios-api", () => ({
  registrarUsuario: vi.fn(),
}));

describe("CrearSesionPage (Registro de Usuario)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("renderiza el formulario de creación de cuenta correctamente", () => {
    render(<CrearSesionPage />);

    expect(
      screen.getByRole("heading", { name: /crear cuenta en lart_duniss/i })
    ).toBeTruthy();
    expect(screen.getByText(/nombre de usuario/i)).toBeTruthy();
    expect(screen.getByText(/correo electrónico/i)).toBeTruthy();
    expect(screen.getByText(/^contraseña$/i)).toBeTruthy();
    expect(screen.getByText(/confirmar contraseña/i)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /registrarme/i })
    ).toBeTruthy();
  });

  it("muestra error y no llama a registrarUsuario si las contraseñas no coinciden", async () => {
    const { container } = render(<CrearSesionPage />);

    const inputUsuario = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const inputEmail = container.querySelector(
      'input[type="email"]'
    ) as HTMLInputElement;
    const inputsPassword = container.querySelectorAll('input[type="password"]');
    const inputPassword = inputsPassword[0] as HTMLInputElement;
    const inputConfirmar = inputsPassword[1] as HTMLInputElement;
    const botonRegistrar = screen.getByRole("button", {
      name: /registrarme/i,
    });

    fireEvent.change(inputUsuario, { target: { value: "victoria" } });
    fireEvent.change(inputEmail, {
      target: { value: "victoria@lartduniss.cl" },
    });
    fireEvent.change(inputPassword, { target: { value: "123456" } });
    fireEvent.change(inputConfirmar, { target: { value: "654321" } });
    fireEvent.click(botonRegistrar);

    await waitFor(() => {
      expect(screen.getByText("Las contraseñas no coinciden.")).toBeTruthy();
      expect(registrarUsuario).not.toHaveBeenCalled();
    });
  });

  it("registra el usuario con rol CLIENTE, muestra éxito y redirige a /iniciar-sesion", async () => {
    vi.useFakeTimers();
    vi.mocked(registrarUsuario).mockResolvedValueOnce({ id: 1 } as never);

    const { container } = render(<CrearSesionPage />);

    const inputUsuario = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const inputEmail = container.querySelector(
      'input[type="email"]'
    ) as HTMLInputElement;
    const inputsPassword = container.querySelectorAll('input[type="password"]');
    const inputPassword = inputsPassword[0] as HTMLInputElement;
    const inputConfirmar = inputsPassword[1] as HTMLInputElement;
    const botonRegistrar = screen.getByRole("button", {
      name: /registrarme/i,
    });

    fireEvent.change(inputUsuario, { target: { value: "victoria" } });
    fireEvent.change(inputEmail, {
      target: { value: "victoria@lartduniss.cl" },
    });
    fireEvent.change(inputPassword, { target: { value: "123456" } });
    fireEvent.change(inputConfirmar, { target: { value: "123456" } });

    await act(async () => {
      fireEvent.click(botonRegistrar);
    });

    expect(registrarUsuario).toHaveBeenCalledWith({
      username: "victoria",
      email: "victoria@lartduniss.cl",
      password: "123456",
      rol: "CLIENTE",
    });
    expect(
      screen.getByText(
        /cuenta creada con éxito\. redirigiendo a iniciar sesión\.\.\./i
      )
    ).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(mockPush).toHaveBeenCalledWith("/iniciar-sesion");
  });

  it("muestra un mensaje de error si registrarUsuario falla", async () => {
    vi.mocked(registrarUsuario).mockRejectedValueOnce(
      new Error("El correo ya está registrado")
    );

    const { container } = render(<CrearSesionPage />);

    const inputUsuario = container.querySelector(
      'input[type="text"]'
    ) as HTMLInputElement;
    const inputEmail = container.querySelector(
      'input[type="email"]'
    ) as HTMLInputElement;
    const inputsPassword = container.querySelectorAll('input[type="password"]');
    const inputPassword = inputsPassword[0] as HTMLInputElement;
    const inputConfirmar = inputsPassword[1] as HTMLInputElement;
    const botonRegistrar = screen.getByRole("button", {
      name: /registrarme/i,
    });

    fireEvent.change(inputUsuario, { target: { value: "victoria" } });
    fireEvent.change(inputEmail, {
      target: { value: "victoria@lartduniss.cl" },
    });
    fireEvent.change(inputPassword, { target: { value: "123456" } });
    fireEvent.change(inputConfirmar, { target: { value: "123456" } });
    fireEvent.click(botonRegistrar);

    await waitFor(() => {
      expect(screen.getByText("El correo ya está registrado")).toBeTruthy();
      expect(mockPush).not.toHaveBeenCalled();
    });
  });
});