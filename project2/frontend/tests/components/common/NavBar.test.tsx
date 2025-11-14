import { screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { renderWithProviders } from "../../test-utils";
import NavBar from "../../../src/components/common/NavBar";

describe("NavBar", () => {
  it("renders main navigation links and login when logged out", async () => {
    renderWithProviders(<NavBar />);

  expect(await screen.findByRole("banner")).toBeInTheDocument();
  const nav = screen.getByRole("navigation", { name: /hovedmeny/i });
  expect(within(nav).getByRole("link", { name: /forside/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /turer/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /favoritter/i })).toBeInTheDocument();
  expect(within(nav).getByRole("link", { name: /om/i })).toBeInTheDocument();
    // MSW mocks me=null by default
    expect(screen.getByRole("link", { name: /logg inn/i })).toBeInTheDocument();
  });
});
