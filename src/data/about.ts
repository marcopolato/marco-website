import type { Locale } from '../i18n/messages';

interface AboutContent {
  greeting: string;
  introduction: string;
  journeyTitle: string;
  journey: string[];
  workTitle: string;
  work: { title: string; description: string }[];
  contactTitle: string;
}

export const aboutContent: Record<Locale, AboutContent> = {
  it: {
    greeting: 'Ciao, sono',
    introduction:
      'Sono uno sviluppatore web e mobile di Padova. In Kuama affianco allo sviluppo il confronto con i clienti e il coordinamento tecnico del team.',
    journeyTitle: 'Come ci sono arrivato',
    journey: [
      'Ho studiato sviluppo di applicazioni mobile all’ITS Kennedy. Ho iniziato con le app in Flutter e poi ho lavorato anche a siti e applicazioni web.',
      'Oggi seguo anche quello che succede prima di scrivere codice: chiarire una richiesta, darle una priorità e capire con il team come affrontarla.',
    ],
    workTitle: 'Come lavoro',
    work: [
      {
        title: 'Chiarire il problema',
        description:
          'Raccolgo le richieste e discuto le priorità con il cliente.',
      },
      {
        title: 'Tradurre le richieste in attività',
        description: 'Scrivo specifiche e organizzo il lavoro con il team.',
      },
      {
        title: 'Restare vicino al codice',
        description: 'Continuo a sviluppare mentre seguo il lavoro del team.',
      },
    ],
    contactTitle: 'Parliamone',
  },
  en: {
    greeting: 'Hi, I’m',
    introduction:
      'I’m a web and mobile developer from Padua. At Kuama I develop software, work with clients, and help coordinate the team’s technical work.',
    journeyTitle: 'How I got here',
    journey: [
      'I studied mobile application development at ITS Kennedy. I started with Flutter apps and went on to build websites and web applications.',
      'Today I also work on what happens before code is written: clarifying a request, setting its priority, and deciding with the team how to approach it.',
    ],
    workTitle: 'How I work',
    work: [
      {
        title: 'Clarify the problem',
        description:
          'I gather requirements and discuss priorities with the client.',
      },
      {
        title: 'Turn requests into tasks',
        description: 'I write specifications and plan the work with the team.',
      },
      {
        title: 'Stay close to the code',
        description:
          'I keep developing while helping coordinate the team’s work.',
      },
    ],
    contactTitle: 'Let’s talk',
  },
};
