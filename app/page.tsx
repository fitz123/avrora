import Image from "next/image";
import Link from "next/link";

import { SiteHeader } from "../components/site-header";
import { homepageFixture } from "../data/homepage";
import styles from "./page.module.css";

type SectionHeadingProps = Readonly<{
  eyebrow: string;
  id: string;
  title: string;
}>;

function SectionHeading({ eyebrow, id, title }: SectionHeadingProps) {
  return (
    <div className={styles.sectionHeading}>
      <p>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

export default function HomePage() {
  const {
    achievements,
    broadcasts,
    contact,
    developmentGoals,
    editorial,
    leadStory,
    partners,
    provenance,
    site,
    supportingStories,
  } = homepageFixture;

  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        Перейти к основному содержанию
      </a>
      <SiteHeader />

      <main className={styles.main} id="main-content" tabIndex={-1}>
        <section
          className={`${styles.section} ${styles.leadSection}`}
          aria-labelledby="lead-heading"
        >
          <SectionHeading
            eyebrow="Редакционная повестка"
            id="lead-heading"
            title="Главное"
          />

          <div className={styles.leadGrid} data-layout="lead-grid">
            <article
              className={styles.leadStory}
              data-story="lead"
              aria-labelledby="lead-story-title"
            >
              <figure className={styles.leadFigure}>
                <Image
                  className={styles.storyImage}
                  src={leadStory.image.src}
                  alt={leadStory.image.alt}
                  width={leadStory.image.width}
                  height={leadStory.image.height}
                  sizes="(max-width: 736px) 100vw, (max-width: 1024px) 92vw, 66vw"
                  preload
                />
                <figcaption>{leadStory.image.provenance}</figcaption>
              </figure>

              <div className={styles.leadCopy}>
                <p className={styles.kicker}>{leadStory.kicker}</p>
                <h3 id="lead-story-title">
                  <a href={leadStory.href}>{leadStory.title}</a>
                </h3>
                <p className={styles.summary}>{leadStory.summary}</p>
              </div>
            </article>

            <div className={styles.supportingRail}>
              {supportingStories.map((story, index) => (
                <article
                  className={styles.supportingStory}
                  data-story="supporting"
                  key={story.title}
                  aria-labelledby={`supporting-story-${index}`}
                >
                  <p className={styles.kicker}>{story.kicker}</p>
                  <h3 id={`supporting-story-${index}`}>
                    <a href={story.href}>{story.title}</a>
                  </h3>
                  <p className={styles.summary}>{story.summary}</p>
                  <a className={styles.sourceLink} href={story.href}>
                    Подробнее в источнике
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="broadcasts-heading">
          <div className={styles.sectionHeaderRow}>
            <SectionHeading
              eyebrow="Смотреть и слушать"
              id="broadcasts-heading"
              title="Последние эфиры"
            />
            <Link className={styles.allLink} href="/broadcasts">
              Все эфиры
            </Link>
          </div>

          <ol className={styles.broadcastGrid}>
            {broadcasts.map((broadcast, index) => (
              <li key={broadcast.href}>
                <article aria-label={`Эфир: ${broadcast.title}`}>
                  <p className={styles.broadcastNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3>
                    <a href={broadcast.href}>{broadcast.title}</a>
                  </h3>
                  <p className={styles.broadcastMeta}>Эфир · Аврора</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <div className={styles.featureGrid}>
          <section
            className={`${styles.section} ${styles.editorial}`}
            aria-labelledby="editorial-heading"
          >
            <SectionHeading
              eyebrow="Редакция"
              id="editorial-heading"
              title="От главного редактора"
            />

            <div className={styles.editorialBody}>
              <figure className={styles.editorialFigure}>
                <Image
                  className={styles.storyImage}
                  src={editorial.image.src}
                  alt={editorial.image.alt}
                  width={editorial.image.width}
                  height={editorial.image.height}
                  sizes="(max-width: 736px) 100vw, (max-width: 1024px) 44vw, 33vw"
                />
                <figcaption>{editorial.image.provenance}</figcaption>
              </figure>

              <blockquote>
                <p>«{editorial.statement}»</p>
                <div className={styles.quoteAttribution}>
                  <cite>{editorial.editor}</cite>
                  <span>{editorial.role}</span>
                </div>
              </blockquote>
            </div>
          </section>

          <section
            className={`${styles.section} ${styles.achievements}`}
            aria-labelledby="achievements-heading"
          >
            <SectionHeading
              eyebrow="Аврора в цифрах"
              id="achievements-heading"
              title="Наши достижения"
            />
            <dl>
              {achievements.map((achievement) => (
                <div key={achievement.label}>
                  <dt>{achievement.value}</dt>
                  <dd>{achievement.label}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section
          className={`${styles.section} ${styles.goals}`}
          aria-labelledby="goals-heading"
        >
          <SectionHeading
            eyebrow="Общее будущее"
            id="goals-heading"
            title="Восемь целей развития"
          />
          <ol aria-label="Цели развития">
            {developmentGoals.map((goal, index) => (
              <li key={goal}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{goal}</h3>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <section className={styles.footerBrand} aria-label="Об Авроре">
            <p className={styles.footerMasthead}>{site.name}</p>
            <p>{site.tagline}</p>
          </section>

          <section aria-labelledby="partners-heading">
            <h2 id="partners-heading">Друзья и партнёры</h2>
            <ul className={styles.partnerList}>
              {partners.map((partner) => (
                <li key={partner.href}>
                  <a href={partner.href}>{partner.name}</a>
                  <span>{partner.description}</span>
                </li>
              ))}
            </ul>
            <a className={styles.footerSource} href={site.sourceUrl}>
              Партнёрские проекты в источнике
            </a>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading">Редакция в Москве</h2>
            <address>
              <span>{contact.address}</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replaceAll(/[\s()-]/g, "")}`}>
                {contact.phone}
              </a>
            </address>
          </section>
        </div>

        <p className={styles.provenance}>
          Фактура прототипа: <a href={provenance.url}>{provenance.label}</a> ·
          проверено <time dateTime={provenance.retrievedOn}>20 августа 2026</time>
        </p>
      </footer>
    </>
  );
}
