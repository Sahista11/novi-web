import klub from '../data/klub.json';

/* All club facts live in src/data/klub.json, which the club can also edit at /admin/ ("Podaci o klubu").
   This file only turns them into the shapes the pages need, so a change there shows up everywhere. */

const query = encodeURIComponent(`${klub.ulica}, ${klub.postanskiBroj} ${klub.grad}`);

export const site = {
  name: 'Šah klub Končar',
  shortName: 'ŠK Končar',
  description:
    'Šah klub Končar je šahovski klub u Zagrebu s tradicijom od 1945. Škola šaha za djecu, treninzi za odrasle, turniri i ligaška natjecanja.',
  email: klub.email,
  phone: {
    label: klub.mobitel,
    international: `+385${klub.mobitel.replace(/\D/g, '').replace(/^0/, '')}`,
    contact: klub.mobitelOsoba,
  },
  address: { street: klub.ulica, postalCode: klub.postanskiBroj, city: klub.grad },
  entrance: klub.ulaz,
  registration: klub.registarskiBroj,
  oib: klub.oib,
  iban: klub.iban,
  social: [
    { label: 'Facebook', href: klub.facebook },
    { label: 'Instagram', href: klub.instagram },
  ],
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
  mapEmbed: `https://www.google.com/maps?q=${query}&z=16&hl=hr&output=embed`,
};

/** The bar at the top of every page. */
export const notice = klub.obavijest.prikazi
  ? { title: klub.obavijest.naslov, text: klub.obavijest.tekst.replace('{adresa}', klub.ulica) }
  : null;

export const nav = [
  { label: 'O nama', href: '/o-nama/' },
  { label: 'Treninzi za djecu', href: '/treninzi-za-djecu/' },
  { label: 'Treninzi za odrasle', href: '/treninzi-za-odrasle/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const enrolment = klub.prijave;

export const members = [
  { value: klub.clanovi.kadeti, label: 'kadeta' },
  { value: klub.clanovi.natjecatelji, label: 'natjecatelja' },
  { value: klub.clanovi.rekreativci, label: 'rekreativaca' },
  { value: klub.clanovi.ukupno, label: 'članova ukupno' },
];

interface Program {
  dani: string;
  termini: { dan: string; vrijeme: string; grupa?: string }[];
  clanarine: { naziv: string; iznos: number }[];
}

const program = ({ dani, termini, clanarine }: Program) => {
  const lowest = Math.min(...clanarine.map(({ iznos }) => iznos));
  return {
    days: dani,
    price: `${clanarine.length > 1 ? 'Od ' : ''}${lowest} € mjesečno`,
    schedule: termini.map(({ dan, vrijeme, grupa = '' }) => ({ day: dan, time: vrijeme, group: grupa })),
    fees: clanarine.map(({ naziv, iznos }) => ({ label: naziv, price: `${iznos} €` })),
  };
};

export const training = { kids: program(klub.djeca), adults: program(klub.odrasli) };
