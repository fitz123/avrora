import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("HomePage", () => {
  it("renders the Russian-language editorial page shell", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("link", { name: "Перейти к основному содержанию" }),
    ).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(
      screen.getByRole("heading", { level: 1, name: "Аврора" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("banner")).getByText(
        "Наша точка зрения станет Вашей точкой опоры",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Источник материалов/ }),
    ).toHaveAttribute("href", "https://ontonet.org/avrora");
    expect(
      screen.getByRole("navigation", { name: "Основные разделы" }),
    ).toBeInTheDocument();
  });

  it("renders the complete editorial homepage hierarchy", () => {
    render(<HomePage />);

    const main = screen.getByRole("main");
    const headings = [
      "Главное",
      "Последние эфиры",
      "От главного редактора",
      "Наши достижения",
      "Восемь целей развития",
    ];

    for (const heading of headings) {
      expect(
        within(main).getByRole("heading", { level: 2, name: heading }),
      ).toBeInTheDocument();
    }

    expect(
      within(main).getAllByRole("article", { name: /эфир:/i }),
    ).toHaveLength(4);
    expect(within(main).getByRole("list", { name: "Цели развития" })).toHaveTextContent(
      "Ответственность за творение",
    );
  });

  it("uses attributed local imagery and renders partner and contact content", () => {
    render(<HomePage />);

    const leadImage = screen.getByRole("img", {
      name: "Абстрактный горизонт с восходящим кругом",
    });

    expect(leadImage).toHaveAttribute("src", "/images/editorial-horizon.svg");
    expect(leadImage).toHaveAttribute("width", "1600");
    expect(leadImage).toHaveAttribute("height", "900");
    expect(
      screen.getAllByText(/Нейтральная иллюстрация прототипа/),
    ).toHaveLength(2);

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("heading", {
        level: 2,
        name: "Друзья и партнёры",
      }),
    ).toBeInTheDocument();
    expect(within(footer).getByRole("link", { name: "Онтосеть" })).toHaveAttribute(
      "href",
      "https://ontonet.org",
    );
    expect(
      within(footer).getByRole("link", { name: "info@aurora.network" }),
    ).toHaveAttribute("href", "mailto:info@aurora.network");
  });
});
