/**
 * PERSONALIZE YOUR CHRISTMAS GIFT HERE
 * ------------------------------------------------------------------
 * Edit any text below to make this website uniquely yours!
 * Save this file, push to GitHub, and GitHub Pages updates automatically.
 *
 * OPTIONAL: ADD A PHOTO BEHIND YOUR LETTER
 * 1. Drop your photo into `src/assets/photos/` (e.g. photo1.jpg).
 * 2. Uncomment the import line below and match your exact filename:
 *
 *    import photo1 from '../assets/photos/photo1.jpg';
 *
 * 3. Add `backgroundImage: photo1,` inside the letter below.
 *    (You can also adjust `backgroundOpacity` between 0.1 and 0.45 for softness.)
 */

export type EnvelopeTheme = 'cream' | 'crimson' | 'evergreen';

export interface LoveLetter {
  /** Unique identifier used to track if the letter has been opened */
  id: string;
  /** Small Roman numeral or label shown quietly above the title */
  number: string;
  /** Title shown on the envelope and inside the letter */
  title: string;
  /** Short poetic line shown beneath the title on the envelope */
  preview: string;
  /** Visual paper theme of the envelope */
  theme: EnvelopeTheme;
  /** Opening greeting inside the letter */
  salutation: string;
  /** Paragraphs of your letter (add, edit, or remove as many as you like) */
  paragraphs: string[];
  /** Closing line before your name */
  closing: string;
  /** Your name or nickname */
  signature: string;
  /** Date printed gently at the top corner of the letter */
  dateLabel: string;
  /** Optional postscript at the bottom of the letter */
  postscript?: string;
  /** Optional photo displayed softly behind the letter paper & backdrop */
  backgroundImage?: string;
  /** Optional photo visibility inside the paper (0.1 to 0.45, defaults to 0.24) */
  backgroundOpacity?: number;
}

export const greetingConfig = {
  kicker: 'December 25 · Made for You',
  headline: 'Merry Christmas, My Love! ❤️',
  subtitle: 'I have a little something special for you.',
  buttonLabel: 'Open Your Gift 💌',
  lettersHeading: 'A Letter for You',
  lettersSubheading: 'Click the envelope to break the seal and read my note.',
  backLabel: 'Back to greeting',
  footerNote: 'With all my love, always.',
};

export const letters: LoveLetter[] = [
  {
    id: 'a-letter-for-you',
    number: 'For My Love',
    title: 'A Letter for You',
    preview: 'Quiet words from my heart to yours',
    theme: 'cream',
    dateLabel: 'Christmas Morning',
    salutation: 'My dearest love,',
    paragraphs: [
      'Another year has swept by, and somehow the warmest part of every single season has been sharing it with you. When I think about what home really feels like, it is never a place on a map—it is the sound of your laugh, the way your eyes brighten when you tell a story, and the quiet comfort of just sitting beside you.',
      'This Christmas, I wanted to give you something simple that stays with you long after the lights are packed away. Something you can open whenever you want a reminder of how deeply loved, admired, and cherished you are.',
      'Thank you for being my calm on busy days, my favorite person to celebrate good news with, and the sweetest part of my everyday life. Loving you is the easiest and best thing I have ever done.',
    ],
    closing: 'Forever yours,',
    signature: 'Your Love',
    postscript: 'P.S. Save the next hug for me tonight.',
  },
];
