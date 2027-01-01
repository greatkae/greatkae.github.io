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
  reading: 'Morning Star, Bleak House & The Unbearable Lightness of Being',
  writing: 'Essays',
  playing: '', // leave empty to hide
  watching: '',
};

// The Bookshelf page: what you're reading right now. progress is 0–100.
export const nowReading = [
  { title: 'We Learn Nothing', creator: 'Tim Kreider', progress: 90 },
  { title: 'The Unbearable Lightness of Being', creator: 'Milan Kundera', progress: 20 },
  { title: 'Bleak House', creator: 'Charles Dickens', progress: 3 },
  { title: 'Morning Star', creator: 'Pierce Brown', progress: 0 },
];

// Books you've finished. Newest at the top. "finished" is just text, e.g. 'Dec 2026'.
// If you've written a review of a book with the same title, it links to it automatically.
// "rating" is for books without a review yet; otherwise the stars come from the review.
export const finishedBooks: { title: string; creator: string; finished: string; rating?: number }[] = [
  { title: 'The Dictionary of Obscure Sorrows', creator: 'John Koenig', finished: 'Dec 2026' },
  { title: 'Golden Son', creator: 'Pierce Brown', finished: 'Dec 2026', rating: 4.5 },
  { title: 'Red Rising', creator: 'Pierce Brown', finished: '2026' },
  { title: 'Long Way Down', creator: 'Jason Reynolds', finished: '', rating: 5 },
  { title: 'The Silent Patient', creator: 'Alex Michaelides', finished: '' },
];

// Poem-a-day goal shown on the Writing page. Set year to 0 to hide it.
export const poemGoal = { year: 2027, target: 365 };
