import photobooth from '../assets/photos/photobooth.jpg';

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
  kicker: "December 25th · For my bebe's eyes only",
  headline: 'Merry Christmas, bebi ko! ❤️',
  subtitle: 'I hope you like this simple gift I made for you bebe!',
  buttonLabel: 'Open meeeee!',
  lettersHeading: 'My pinagpuyatan na letter :p ',
  lettersSubheading: 'Click mo lang yung envelope baby!',
  backLabel: 'Back to greeting',
  footerNote: 'With all my love, always.',
};

export const letters: LoveLetter[] = [
  {
    id: 'a-letter-for-you',
    number: 'For my one and only baby bebi',
    title: 'Not so nakakaiyak na love letter',
    preview: 'Quiet words from my heart to yours',
    theme: 'cream',
    backgroundImage: photobooth,
    backgroundOpacity: 0.80,
    dateLabel: 'december 25th 2026',
    salutation: 'My dearest bebi,',

    paragraphs: [
      'merry christmas to my beautiful and lovely woman!! sana mag enjoy ka sa christmas day mo and sana manalo ka sa mga palaro later HAHAHA! 3 years na tayo nagcecelebrate ng christmas together, and im so happy na ikaw pa rin kasama ko hanggang ngayon. ❤️',

      'i hope matuwa ka sa simple gift na ginawa ko. hindi kasi ako makatulog eh eme haa, and sana gumana siya? sana!! nababasa mo na talaga siya so ibig sabihin gumagana siya HAHAHA! i love you forever and ever and ever. i will always be here for you, my bebe.',

      'sorry baby kasi hindi ko pa mabigay yung christmas gift na gusto mo this time which is canon or nikon na digicam na malabo na ewan ang picture hahaha. alam mo naman na gusto ko ibigay sayo lahat ng gusto mo, and i hope hindi ka madisappoint sa akin kasi alam mo naman my situation haha. babawi ako baby, promise!! sorry din kasi parating pa lang talaga yung christmas gift mo HAHAHA. konting wait lang muna bebe, pinaexpdite ko nahaha',

      'and also sana wag ka na malungkot sa nawala mong sapatos HAHAHA. bili nalang tayo ng bago soon pag may pera na tayo. sa ngayon ipon muna tayo baby HAHAHA. wag ka na malungkot ha, babawi tayo dyan!!',

      'i wish you nothing but the best bebi. sana alam mo kung gaano ako kasaya at ka grateful na ikaw yung kasama ko sa buhay. i look forward sa marami pa nating christmas together, more memories, more mukbangs, and more momol este moments w u. i love you so much baby!!'
    ],

    closing: 'ang pinaka pogi at nag iisa mong baby,',
    signature: 'enz',
    postscript: 'p.s. see you on new years eve baby!! i love youuu!!',
  },
];