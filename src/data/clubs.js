// Clubes de la página /clubs, en el orden en que he pasado por ellos.
// logo: archivo de public/assets/images/clubs. Sin logo, sale un recuadro con `initials`.
// background: color del recuadro del logo. text: { es, en }, opcional. years: '2013–2014', opcional.
// races: ids de races.json corridas con el club. photos: [{ url, caption: { es, en } }], opcional.
const logo = (file) => `./assets/images/clubs/${file}`;

export const CLUBS = {
  running: [
    {
      id: '42195',
      name: '42195.es',
      logo: logo('42195.webp'),
      background: '#000000',
      website: 'http://www.42195.es/',
      races: ['subida-al-pico-veleta-2012', 'eco-trail-de-paris-2013', 'ultra-trail-serra-de-tramuntana-2013'],
    },
    {
      id: 'calvia',
      name: 'Club Atletismo Calvià',
      place: 'Calvià, Mallorca',
      logo: logo('calvia.webp'),
      background: '#c8201f',
      website: 'https://www.instagram.com/ada_calvia/',
      races: ['comrades-marathon-2015'],
    },
    {
      id: 'ferrer-hotels',
      name: 'Ferrer Hotels',
      place: 'Mallorca',
      initials: 'FH',
      races: ['24-horas-de-vigo-2017', 'comrades-marathon-2018'],
    },
    {
      id: 'sa-pobla',
      name: 'Club Atletisme Sa Pobla',
      place: 'Sa Pobla, Mallorca',
      initials: 'SP',
      races: ['costa-brava-stage-run-2019'],
    },
    {
      id: 'campos',
      name: 'Club Atletisme Campos',
      place: 'Campos, Mallorca',
      logo: logo('campos.webp'),
      background: '#ffffff',
      website: 'https://www.instagram.com/clubatletisme_campos/',
    },
    {
      id: 'joan-comes',
      name: 'Club Atletisme Joan Comes',
      place: 'Mallorca',
      logo: logo('joan-comes.webp'),
      background: '#ffa13f',
      website: 'https://www.instagram.com/ca_joancomes/',
    },
    {
      id: 'camargo',
      name: 'Club Atletismo Camargo',
      place: 'Camargo, Cantabria',
      logo: logo('camargo.webp'),
      background: '#ffffff',
      website: 'https://www.instagram.com/atletismocamargo/',
      current: true,
      races: ['maraton-de-toronto-2026'],
    },
  ],
  triathlon: [
    {
      id: 'sescapada',
      name: "S'Escapada",
      place: 'Campos, Mallorca',
      logo: logo('sescapada.webp'),
      background: '#1d1a1b',
      website: 'https://www.facebook.com/sescapadacampos/',
      races: ['formentera-all-round-trail-2021'],
    },
    {
      id: 'rovellats',
      name: 'Club Esportiu Rovellats',
      place: 'Llucmajor, Mallorca',
      logo: logo('rovellats.webp'),
      background: '#000000',
      website: 'https://www.instagram.com/clubesportiurovellats/',
      races: ['6-horas-de-burjassot-2024'],
    },
  ],
};
