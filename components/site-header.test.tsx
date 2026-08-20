import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { homepageFixture } from "../data/homepage";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("presents the Aurora brand and utility actions", () => {
    render(<SiteHeader />);

    const banner = screen.getByRole("banner");

    expect(
      within(banner).getByRole("heading", {
        level: 1,
        name: homepageFixture.site.name,
      }),
    ).toBeInTheDocument();
    expect(within(banner).getByText(homepageFixture.site.tagline)).toBeVisible();
    expect(
      within(banner).getByRole("link", { name: /Источник материалов/ }),
    ).toHaveAttribute("href", homepageFixture.provenance.url);
    expect(
      within(banner).getByRole("link", { name: "Написать в редакцию" }),
    ).toHaveAttribute("href", `mailto:${homepageFixture.contact.email}`);
    expect(
      within(banner).getByRole("navigation", { name: "Ссылки редакции" }),
    ).toBeInTheDocument();
  });

  it("keeps every primary section in a labelled navigation list", () => {
    render(<SiteHeader />);

    const navigation = screen.getByRole("navigation", {
      name: "Основные разделы",
    });
    const sectionList = within(navigation).getByRole("list");

    expect(within(sectionList).getAllByRole("listitem")).toHaveLength(
      homepageFixture.navigation.length,
    );

    for (const section of homepageFixture.navigation) {
      expect(
        within(sectionList).getByRole("link", { name: section.label }),
      ).toHaveAttribute("href", section.href);
    }
  });
});
