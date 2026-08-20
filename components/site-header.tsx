import Link from "next/link";

import { homepageFixture } from "../data/homepage";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const { contact, navigation, provenance, site } = homepageFixture;

  return (
    <header className={styles.header}>
      <div className={styles.utility}>
        <div className={styles.utilityInner}>
          <p className={styles.identity}>
            <span>{site.legalName}</span>
            <span className={styles.place}>Москва</span>
          </p>
          <nav className={styles.actions} aria-label="Ссылки редакции">
            <a
              href={provenance.url}
              rel="noreferrer"
              target="_blank"
              aria-label="Источник материалов (откроется в новой вкладке)"
            >
              Источник материалов
            </a>
            <a href={`mailto:${contact.email}`}>Написать в редакцию</a>
          </nav>
        </div>
      </div>

      <div className={styles.masthead}>
        <h1 className={styles.title}>
          <Link href="/">{site.name}</Link>
        </h1>
        <p className={styles.tagline}>{site.tagline}</p>
      </div>

      <nav className={styles.navigation} aria-label="Основные разделы">
        <ul>
          {navigation.map((section) => (
            <li key={section.href}>
              <Link href={section.href}>{section.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
