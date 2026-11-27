import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { Input, Multi, Check } from "./Fields";
afterEach(cleanup);
it("associates labels and hints with inputs", () => {
  render(
    <Input label="Apelido" hint="Fictício" value="" onChange={() => {}} />,
  );
  expect(screen.getByLabelText("Apelido")).toHaveAccessibleDescription(
    "Fictício",
  );
});
it("exposes selected state and keyboard-native checkbox behavior", () => {
  const change = vi.fn();
  render(
    <Multi
      label="Dias"
      options={["seg", "ter"]}
      value={["seg"]}
      onChange={change}
    />,
  );
  expect(screen.getByRole("group", { name: "Dias" })).toBeInTheDocument();
  expect(screen.getByLabelText("seg")).toBeChecked();
  fireEvent.click(screen.getByLabelText("ter"));
  expect(change).toHaveBeenCalledWith(["seg", "ter"]);
});
it("never prechecks consent without explicit state", () => {
  render(<Check label="Aceito" checked={false} onChange={() => {}} />);
  expect(screen.getByLabelText("Aceito")).not.toBeChecked();
});
