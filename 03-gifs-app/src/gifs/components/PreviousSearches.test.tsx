import { describe, expect, test, vi } from "vitest";
import PreviousSearches from "./PreviousSearches";
import { fireEvent, render, screen } from "@testing-library/react";

describe("PreviousSearches", () => {
  test("should render component", () => {
    const searches = ["elden ring", "dark souls"];
    const { container } = render(<PreviousSearches searches={searches} onLabelClicked={() => { }} />);

    const searchList = Array.from(container.getElementsByTagName("li"));
    expect(searchList.map(item => item.innerHTML)).toStrictEqual(searches);
  });

  test("should call onLabelClicked when clicking on a search item", () => {
    const onLabelClicked = vi.fn();
    const searches = ["elden ring", "dark souls"];
    render(<PreviousSearches searches={searches} onLabelClicked={onLabelClicked} />);

    const searchItem = screen.getByText("elden ring");
    fireEvent.click(searchItem);

    expect(onLabelClicked).toHaveBeenCalledOnce();
  })
});