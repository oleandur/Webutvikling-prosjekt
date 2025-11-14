import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import SkeletonCard from "../../../src/components/ui/SkeletonCard";

describe("SkeletonCard", () => {
  it("renders skeleton elements", () => {
    const { container } = render(
      <ul>
        <SkeletonCard />
      </ul>
    );
    expect(container.querySelector(".skeleton")).toBeTruthy();
  });
});
