// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Button } from "../../src/components/ui/button/button";
import { Field } from "../../src/components/ui/field/field";
import { Input } from "../../src/components/ui/input/input";

afterEach(cleanup);
describe("shared controls", () => {
  it("prevents duplicate submissions while pending", () => {
    render(<Button pending>Save</Button>);
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("associates labels and announces field errors", () => {
    render(<Field id="email" label="Email" error="Invalid"><Input id="email" aria-describedby="email-error" /></Field>);
    expect(screen.getByLabelText("Email")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("Invalid");
  });
});
