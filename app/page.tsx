import { SiteHeader } from "../components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell">
        <section className="foundation" aria-labelledby="prototype-title">
          <p className="foundation__eyebrow">Редакционная платформа</p>
          <h2 id="prototype-title">Прототип главной страницы</h2>
          <div className="foundation__rule" aria-hidden="true" />
          <p className="foundation__status">
            Главные материалы и эфиры появятся на следующем этапе.
          </p>
        </section>
      </main>
    </>
  );
}
