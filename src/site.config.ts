// One place for the site's identity. Change the name here and it changes everywhere.
export const SITE = {
  // true: the published site shows only a "Site en préparation / Coming soon" page, hidden from search engines.
  // false: the full site is published. Commit the change and the site updates in a few minutes.
  comingSoon: false,
  name: 'Alexandre’s Flight Log',
  author: 'Alexandre Chanoux',
  defaultLang: 'fr' as const,
  // Decorative reference point shown in the masthead (Paris-Charles de Gaulle).
  station: { icao: 'LFPG', coords: '49°00′35″N 002°32′52″E' },
  // Contact details shown on the About page and in the footer.
  contact: {
    linkedin: 'https://www.linkedin.com/in/alexandrechanoux/',
    email: 'alexandre.chanoux1@essec.edu',
    // To show a phone number on the About page, add for example:
    // phone: '+33600000000', phoneDisplay: '+33 6 00 00 00 00',
  },
};
