import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "./render";
import { DefaultsTab } from "@/app/(app)/admin/tabs/DefaultsTab";

describe("admin defaults tab", () => {
  it("selects the configured locale and reports a new choice", () => {
    const onChange = vi.fn();
    render(<DefaultsTab defaultLocale="es-ES" onChange={onChange} isPending={false} />);

    const select = screen.getByLabelText("Default language");
    expect(select).toHaveValue("es-ES");
    expect(Array.from(select.querySelectorAll("option")).map((option) => option.value)).toEqual([
      "en-US",
      "de-DE",
      "es-ES",
      "nl-NL",
    ]);

    fireEvent.change(select, { target: { value: "nl-NL" } });
    expect(onChange).toHaveBeenCalledWith("nl-NL");
  });

  it("disables the selector while a save is pending", () => {
    render(<DefaultsTab defaultLocale="en-US" onChange={vi.fn()} isPending />);
    expect(screen.getByLabelText("Default language")).toBeDisabled();
  });
});
