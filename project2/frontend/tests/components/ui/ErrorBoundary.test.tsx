import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import ErrorBoundary from "../../../src/components/ui/ErrorBoundary";
import React from "react";

const Boom: React.FC = () => {
  throw new Error("Boom");
};

describe("ErrorBoundary", () => {
  it("shows fallback and allows retry to recover", () => {
    const { rerender } = renderWithProviders(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/noe gikk galt/i)).toBeInTheDocument();
    const retry = screen.getByRole("button", { name: /prøv igjen/i });
    fireEvent.click(retry);

    // After reset, render a healthy child
    rerender(
      <ErrorBoundary>
        <div>Hei</div>
      </ErrorBoundary>
    );
    expect(screen.getByText("Hei")).toBeInTheDocument();
  });
});
