export const site = {
  name: 'Šah klub Končar',
  shortName: 'ŠK Končar',
  description:
    'Šah klub Končar je šahovski klub u Zagrebu s tradicijom od 1945. Škola šaha za djecu, treninzi za odrasle, turniri i ligaška natjecanja.',
  email: 'sah.klub@koncar.hr',
  phone: { label: '099 5020 933', href: 'tel:+385995020933', contact: 'Bruno Erenda, trener' },
  address: { street: 'Fallerovo šetalište 20', postalCode: '10000', city: 'Zagreb' },
  entrance: 'ulaz s istočne strane',
  registration: '21001057',
  oib: '17776411638',
  iban: 'HR9623900011198000232',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/SahklubKoncar' },
    { label: 'Instagram', href: 'https://www.instagram.com/sahklubkoncar/' },
  ],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fallerovo+%C5%A1etali%C5%A1te+20%2C+Zagreb',
  mapEmbed: 'https://www.google.com/maps?q=Fallerovo+%C5%A1etali%C5%A1te+20,+10000+Zagreb&z=16&hl=hr&output=embed',
};

/** Obavijest na vrhu svake stranice. Postavi na null kad više nije potrebna. */
export const notice: { title: string; text: string } | null = {
  title: 'Klub je promijenio lokaciju.',
  text: 'Nova adresa je Fallerovo šetalište 20, a ulaz je s istočne strane.',
};

export const nav = [
  { label: 'O nama', href: '/o-nama/' },
  { label: 'Treninzi za djecu', href: '/treninzi-za-djecu/' },
  { label: 'Treninzi za odrasle', href: '/treninzi-za-odrasle/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

/** Termini i članarine. Naslovnica i stranice treninga čitaju podatke odavde. */
export const training = {
  kids: {
    days: 'Ponedjeljkom, utorkom i četvrtkom',
    schedule: [
      { day: 'Ponedjeljak', time: '18:40 – 19:40', group: 'Početna' },
      { day: 'Ponedjeljak', time: '19:45 – 21:00', group: 'Napredna' },
      { day: 'Utorak', time: '18:40 – 19:40', group: 'Srednja' },
      { day: 'Utorak', time: '19:45 – 21:00', group: 'Napredna' },
      { day: 'Četvrtak', time: '18:40 – 19:40', group: 'Početna i srednja' },
    ],
    fees: [
      { label: 'Jedan trening tjedno', price: '30 €' },
      { label: 'Dva treninga tjedno', price: '45 €' },
    ],
  },
  adults: {
    days: 'Četvrtkom od 19:30 do 21:00',
    schedule: [{ day: 'Četvrtak', time: '19:30 – 21:00', group: '' }],
    fees: [{ label: 'Članarina', price: '40 €' }],
  },
};
