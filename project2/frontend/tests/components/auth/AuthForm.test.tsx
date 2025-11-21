import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AuthForm from "../../../src/components/user/AuthForm";
import { MemoryRouter } from "react-router-dom";

describe("AuthForm", () => {
  it("renders fields and calls submit and switch", () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    const onSwitchMode = vi.fn();
    const fields = {
      email: "test@example.com",
      setEmail: vi.fn(),
      displayName: "",
      setDisplayName: vi.fn(),
      password: "",
      setPassword: vi.fn(),
      confirm: "",
      setConfirm: vi.fn(),
    };

    render(
      <MemoryRouter>
      <AuthForm
        mode="login"
        title="Logg inn"
        busy={false}
        formError={null}
        fields={fields}
        onSubmit={onSubmit}
        onSwitchMode={onSwitchMode}
      />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/e-post/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /logg inn/i }));
    expect(onSubmit).toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", { name: /bytt til registrering|opprett bruker/i })
    );
    expect(onSwitchMode).toHaveBeenCalled();
  });
});
