import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "@testing-library/react";
import Spinner, { LoadingState } from "../../../src/components/ui/Spinner";

describe("Spinner", () => {
  it("renders status role and sr-only label", () => {
    render(<Spinner label="Laster…" />);
    const status = screen.getByRole("status");
    expect(status).toBeInTheDocument();
    expect(screen.getByText(/laster/i)).toBeInTheDocument();
  });

  it("renders LoadingState wrapper", () => {
    render(<LoadingState label="Henter data" />);
    // Wrapper and inner spinner both have role=status
    expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
    expect(screen.getByText(/henter data/i)).toBeInTheDocument();
  });
});
