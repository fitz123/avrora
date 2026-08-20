import { describe, expect, it } from "vitest";

import { homepageFixture } from "./homepage";

describe("homepageFixture", () => {
  it("retains the Aurora editorial facts needed by the homepage", () => {
    expect(homepageFixture.site).toMatchObject({
      name: "Аврора",
      tagline: "Наша точка зрения станет Вашей точкой опоры",
    });
    expect(homepageFixture.broadcasts).toHaveLength(4);
    expect(homepageFixture.developmentGoals).toHaveLength(8);
    expect(homepageFixture.achievements).toHaveLength(4);
    expect(homepageFixture.editorial.editor).toBe("Дмитрий Евстафьев");
  });

  it("keeps broadcast titles unique and points source material to Aurora", () => {
    const titles = homepageFixture.broadcasts.map(({ title }) => title);
    const sourceUrls = [
      homepageFixture.site.sourceUrl,
      homepageFixture.editorial.sourceUrl,
      homepageFixture.provenance.url,
      ...homepageFixture.broadcasts.map(({ href }) => href),
    ];

    expect(new Set(titles)).toHaveProperty("size", titles.length);
    expect(sourceUrls).toHaveLength(7);

    for (const sourceUrl of sourceUrls) {
      const url = new URL(sourceUrl);

      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("ontonet.org");
    }
  });
});
