import { describe, expect, test, vi } from "vitest";
import SearchBar from "./SearchBar";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

describe("Search Bar", () => {
  test("should render serachbar correctly", () => {
    const { container } = render(<SearchBar onQuery={() => { }} />);
    expect(container).toMatchSnapshot();
  });

  test("should call onQuery with the correct value after 700ms", async () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test" } });

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalled();
      expect(onQuery).toHaveBeenCalledWith("test");
    });
  });

  test("should call only once with the last value (debounce)", async () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test" } });

    await waitFor(() => {
      expect(onQuery).toHaveBeenCalledOnce();
      expect(onQuery).toHaveBeenCalledWith("test");
    });
  });

  test("should call onQuery when button clicked with the input value", () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test" } });

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(onQuery).toHaveBeenCalledOnce();
    expect(onQuery).toHaveBeenCalledWith("test");
  });

  test("should have correct placeholder value", () => {
    render(<SearchBar onQuery={() => { }} />);

    const value = "Buscar gif";
    expect(screen.getByPlaceholderText(value)).toBeDefined;
  });

  test("should call onQuery when pressing enter", () => {
    const onQuery = vi.fn();
    render(<SearchBar onQuery={onQuery} />);

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(onQuery).toHaveBeenCalledWith("test");
  });
});