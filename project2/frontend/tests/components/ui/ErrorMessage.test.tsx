import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import ErrorMessage from "../../../src/components/ui/ErrorMessage";

describe("ErrorMessage", () => {
  it("shows title, message and retry button", () => {
    const onRetry = vi.fn();
    renderWithProviders(
      <ErrorMessage title="Feil" error={new Error("Oops")} onRetry={onRetry} />
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/feil/i)).toBeInTheDocument();
    expect(screen.getByText(/oops/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /prøv igjen/i }));
    expect(onRetry).toHaveBeenCalled();
  });
});
