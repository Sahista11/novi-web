import klub from '../data/klub.json';

/* All club facts live in src/data/klub.json, which the club can also edit at /admin/ ("Podaci o klubu").
   This file only adds what follows from them, so a change there shows up everywhere. */

export interface Program {
  dani: string;
  termini: { dan: string; vrijeme: string; grupa?: string }[];
  clanarine: { naziv: string; iznos: number }[];
}

const town = `${klub.postanskiBroj} ${klub.grad}`;
const map = `https://www.google.com/maps?q=${encodeURIComponent(`${klub.ulica}, ${town}`)}`;

export const site = {
  ...klub,
  name: 'Šah klub Končar',
  description:
    'Šah klub Končar je šahovski klub u Zagrebu s tradicijom od 1945. Škola šaha za djecu, treninzi za odrasle, turniri i ligaška natjecanja.',
  tel: `+385${klub.mobitel.replace(/\D/g, '').replace(/^0/, '')}`,
  town,
  address: `${klub.ulica}, ${town}, ${klub.ulaz}`,
  mapUrl: map,
  mapEmbed: `${map}&z=16&hl=hr&output=embed`,
  social: { Facebook: klub.facebook, Instagram: klub.instagram },
  notice: klub.obavijest.prikazi && klub.obavijest.tekst.replace('{adresa}', klub.ulica),
};

export const nav = {
  'O nama': '/o-nama/',
  'Treninzi za djecu': '/treninzi-za-djecu/',
  'Treninzi za odrasle': '/treninzi-za-odrasle/',
  Blog: '/blog/',
  Kontakt: '/kontakt/',
};
