import { describe, it, expect } from "vitest";
import { renderWithProviders } from "../../test-utils";
import AppRoutes from "../../../src/components/common/AppRoutes";

// Smoke test to ensure routes render without crashing at '/'
describe("AppRoutes", () => {
  it("renders HomePage on /", () => {
    const { container } = renderWithProviders(<AppRoutes />);
    expect(container).toBeTruthy();
  });
});
