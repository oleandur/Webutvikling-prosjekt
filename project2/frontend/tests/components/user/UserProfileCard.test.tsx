import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent, render } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import { UserProfileCard } from "../../../src/components/user/UserProfileCard";

describe("UserProfileCard", () => {
  it("renders user info and actions", () => {
    const onShowReviews = vi.fn();
    const onBack = vi.fn();
    const onLogout = vi.fn();
    renderWithProviders(
      <UserProfileCard
        name="Ola Nordmann"
        email="ola@example.com"
        onShowReviews={onShowReviews}
        showingReviews={false}
        onBack={onBack}
        onLogout={onLogout}
        loggingOut={false}
      />
    );

    expect(screen.getByRole("heading", { name: /ola nordmann/i })).toBeInTheDocument();
    expect(screen.getByText(/ola@example.com/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /vis mine omtaler/i }));
    expect(onShowReviews).toHaveBeenCalled();
  });
});

describe("UserProfileCard snapshot", () => {
  it("matches snapshot for default view", () => {
    const { container } = render(
      <UserProfileCard
        name="Ola Nordmann"
        email="ola@example.com"
        showingReviews={false}
        loggingOut={false}
        onShowReviews={() => {}}
        onBack={() => {}}
        onLogout={() => {}}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it("matches snapshot when showing reviews", () => {
    const { container } = render(
      <UserProfileCard
        name="Ola Nordmann"
        email="ola@example.com"
        showingReviews={true}
        loggingOut={false}
        onShowReviews={() => {}}
        onBack={() => {}}
        onLogout={() => {}}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
