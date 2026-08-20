export type HomepageLink = {
  readonly label: string;
  readonly href: string;
};

export type Broadcast = {
  readonly title: string;
  readonly href: string;
};

export type Achievement = {
  readonly value: string;
  readonly label: string;
};

export type HomepageFixture = {
  readonly site: {
    readonly name: string;
    readonly legalName: string;
    readonly tagline: string;
    readonly sourceUrl: string;
  };
  readonly navigation: readonly HomepageLink[];
  readonly broadcasts: readonly Broadcast[];
  readonly achievements: readonly Achievement[];
  readonly editorial: {
    readonly editor: string;
    readonly role: string;
    readonly statement: string;
    readonly sourceUrl: string;
  };
  readonly developmentGoals: readonly string[];
  readonly contact: {
    readonly email: string;
    readonly phone: string;
    readonly address: string;
  };
  readonly provenance: {
    readonly label: string;
    readonly url: string;
    readonly retrievedOn: string;
  };
};

const sourcePage = "https://ontonet.org/avrora";

export const homepageFixture = {
  site: {
    name: "Аврора",
    legalName: "РИА «Аврора»",
    tagline: "Наша точка зрения станет Вашей точкой опоры",
    sourceUrl: sourcePage,
  },
  navigation: [
    { label: "Лента", href: "/feed" },
    { label: "Эфиры", href: "/broadcasts" },
    { label: "Редакция", href: "/editorial" },
  ],
  broadcasts: [
    {
      title:
        "Советский опыт организационно-деятельностных игр, или Как вернуть ОДИ в день сегодняшний | Громыко",
      href:
        "https://ontonet.org/la/video/sovetskij-opyt-organizatsionno-deyatelnostnykh-igr-ili-kak-vernut-odi-v-den-segodnyashnij-gromyko",
    },
    {
      title:
        "Вне идеологии, вне цели, или Как мы последовательно теряем молодых | Боглаев | Цветаев",
      href:
        "https://ontonet.org/la/video/vne-ideologii-vne-tseli-ili-kak-my-posledovatelno-teryaem-molodykh-boglaev-tsvetaev",
    },
    {
      title:
        "Политически организованное общество, или Почему бунт эффективнее выборов | Коломейцев | Рычков",
      href:
        "https://ontonet.org/la/video/politicheski-organizovannoe-obshchestvo-ili-pochemu-bunt-effektivnee-vyborov-kolomejtsev-rychkov",
    },
    {
      title:
        "Персональная ответственность, или Какая она, коммунистическая свобода | Иванов | Рычков",
      href:
        "https://ontonet.org/la/video/personalnaya-otvetstvennost-ili-kakaya-ona-kommunisticheskaya-svoboda-ivanov-rychkov",
    },
  ],
  achievements: [
    { value: "3 000", label: "просмотров в месяц" },
    { value: "1 500", label: "уникальных зрителей" },
    { value: "5 000", label: "проведённых эфиров" },
    { value: "8 лет", label: "честного служения обществу и будущему" },
  ],
  editorial: {
    editor: "Дмитрий Евстафьев",
    role: "Главный редактор",
    statement:
      "Аврора ищет пути естественного развития на основе живых традиционных ценностей — ради жизни народа, страны и человечества.",
    sourceUrl: sourcePage,
  },
  developmentGoals: [
    "Восстановление традиционных основ",
    "Всеобщая неделимая безопасность",
    "Соборность и взаимодействие",
    "Труд и забота о будущем",
    "Честь и достоинство",
    "Технологии на службе человека",
    "Сбалансированная экономика",
    "Ответственность за творение",
  ],
  contact: {
    email: "info@aurora.network",
    phone: "+7 (495) 111-22-72",
    address: "Москва, улица Макаренко, 2/21, строение 2",
  },
  provenance: {
    label: "Страница РИА «Аврора» на платформе «Онтосеть»",
    url: sourcePage,
    retrievedOn: "2026-08-20",
  },
} as const satisfies HomepageFixture;
