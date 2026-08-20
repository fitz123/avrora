import { homepageFixture } from "../data/homepage";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="foundation" aria-labelledby="site-title">
        <p className="foundation__eyebrow">Редакционная платформа</p>
        <h1 id="site-title">{homepageFixture.site.name}</h1>
        <p className="foundation__tagline">{homepageFixture.site.tagline}</p>
        <div className="foundation__rule" aria-hidden="true" />
        <p className="foundation__status">Прототип главной страницы</p>
        <a
          className="foundation__source"
          href={homepageFixture.provenance.url}
          rel="noreferrer"
          target="_blank"
        >
          Источник материалов
        </a>
      </section>
    </main>
  );
}
