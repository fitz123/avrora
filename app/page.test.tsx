import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("HomePage", () => {
  it("renders the Russian-language editorial page shell", () => {
    render(<HomePage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Аврора" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Наша точка зрения станет Вашей точкой опоры"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Источник материалов/ }),
    ).toHaveAttribute("href", "https://ontonet.org/avrora");
    expect(
      screen.getByRole("navigation", { name: "Основные разделы" }),
    ).toBeInTheDocument();
  });
});
