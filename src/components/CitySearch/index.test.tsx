import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CitySearch } from ".";

describe("CitySearch", () => {
  it("calls onChange when user types", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<CitySearch value="" onChange={onChange} />);

    const input = screen.getByRole("textbox");

    await user.type(input, "London");

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith("n");
  });
});
