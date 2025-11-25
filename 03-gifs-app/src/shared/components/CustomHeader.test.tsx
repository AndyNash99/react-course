import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import CustomHeader from "./CustomHeader";

describe("CustomHeader", () => {
  const title = "Header title";

  test("should render the title correctly", () => {
    const screen = render(<CustomHeader title={title} />);
    expect(screen.getByText(title)).toBeDefined();
  });

  test("should render the description when provided", () => {
    const description = "This is the custom header description";
    const screen = render(<CustomHeader title={title} description={description} />);
    expect(screen.getByText(description)).toBeDefined();
  });

  test("should not render description when not provided", () => {
    const { container } = render(<CustomHeader title={title} />);
    const h1Elements = container.getElementsByTagName("h1");
    expect(h1Elements[0].innerHTML).toBe(title);
    expect(container.getElementsByTagName("p").length).toBe(0);
  });
})