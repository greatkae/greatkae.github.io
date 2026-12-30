// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: your name, links and what you're up to.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Kwaku Agyeman-Manu Junior',
  description: 'Kwaku Agyeman-Manu Junior: soon-to-be data science graduate, writer, and reader.',
  tagline: 'Soon-to-be Data Science graduate, writer, and reader. This place holds everything from my thoughts to my projects.',
  links: {
    github: 'https://github.com/greatkae',
    substack: 'https://substack.com/@fatpocketwrite', // e.g. 'https://yourname.substack.com'
    email: 'kagyemanmanu240@gmail.com',    // e.g. 'you@example.com'
    linkedin: 'https://www.linkedin.com/in/kwaku-agyeman-manu-405712287/',
  },
};

// The "what I'm up to" tiles on the home page. Empty values are hidden.
export const status = {
  reading: 'Golden Son, Pierce Brown',
  writing: 'Essays',
  playing: '', // leave empty to hide
  watching: '',
};

// The Bookshelf page: what you're reading right now. progress is 0–100.
export const nowReading = [
  { title: 'Golden Son', creator: 'Pierce Brown', progress: 50 },
  { title: 'We Learn Nothing', creator: 'Tim Kreider', progress: 90 },
];

// Poem-a-day goal shown on the Writing page. Set year to 0 to hide it.
export const poemGoal = { year: 2027, target: 365 };
