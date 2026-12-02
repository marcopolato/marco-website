import type { Locale } from '../i18n/messages';

interface Interest {
  id: string;
  title: string;
  description: string;
  project?: { slug: string; label: string };
}

interface InterestsContent {
  intro: string;
  items: Interest[];
}

export const interestsContent: Record<Locale, InterestsContent> = {
  it: {
    intro: 'Il calcio, le cose che colleziono e quelle che scopro in viaggio.',
    items: [
      {
        id: 'football',
        title: 'Calcio e allenamento',
        description:
          'Mi piace giocare a calcio, allenarmi e capire meglio come si muove il corpo.',
      },
      {
        id: 'pokemon',
        title: 'Carte Pokémon',
        description:
          'Colleziono carte e prodotti Pokémon. Per tenere traccia della collezione ho iniziato a progettare TrackDex in Figma.',
        project: { slug: 'trackdex', label: 'Vedi TrackDex' },
      },
      {
        id: 'lego',
        title: 'LEGO',
        description:
          'Mi piace vedere una costruzione prendere forma, pezzo dopo pezzo.',
      },
      {
        id: 'travel',
        title: 'Viaggi',
        description:
          'Mi piace costruire un itinerario e lasciare spazio a quello che scopro lungo il percorso.',
      },
    ],
  },
  en: {
    intro:
      'Football, the things I collect, and what I discover while travelling.',
    items: [
      {
        id: 'football',
        title: 'Football and training',
        description:
          'I enjoy playing football, training, and learning how the body moves.',
      },
      {
        id: 'pokemon',
        title: 'Pokémon cards',
        description:
          'I collect Pokémon cards and products. To keep track of my collection, I started designing TrackDex in Figma.',
        project: { slug: 'trackdex', label: 'View TrackDex' },
      },
      {
        id: 'lego',
        title: 'LEGO',
        description: 'I enjoy watching a build take shape, piece by piece.',
      },
      {
        id: 'travel',
        title: 'Travel',
        description:
          'I enjoy planning an itinerary and leaving room for what I discover along the way.',
      },
    ],
  },
};
