// Design tokens, mirrored from the `ChronoMap Tokens` variable collection in Figma
// (file nGpbcLweFWROFc3oaonWrO, page "Page 1 - Hi Fi"). Keep the two in step.
//
// The A2 prototype was greyscale low-fi. This is the A3 high-fidelity pass: a warm paper ground,
// deep archival blue as the ink, and golden-hour amber reserved for the two things that have to
// stand out - capture conditions, and the host.
export const C = {
  bg: '#F6F5F2',
  surface: '#FFFFFF',
  surfaceAlt: '#EDEBE6',
  placeholder: '#E2DFD8',
  border: '#DCD9D2',
  borderStrong: '#C3BFB6',
  // A side of the landmark that still needs photos. This started life as `borderStrong`, but
  // that token is a border colour at 1.68:1 and the radar was using it to say something, which
  // is a 3:1 job. Splitting the two kept 25 borders light and gave the 10 meaningful dots a
  // colour that can actually be seen.
  //
  // Corrected 19 Dec 2026 (AGY audit): the split above happened in the Figma file (25 stroke and
  // 10 fill bindings, counted there). It has not happened in this app. Nothing in `src/` uses
  // `thin`: `Radar` in `kit.tsx` still draws a thin side with a `borderStrong` ring (1.83:1 on
  // `surface`), and the "thin" `LegendDot` on `briefing.tsx` and `coverage.tsx` is `borderStrong`
  // too. Both are under the 3:1 this token was made to clear.
  thin: '#908D87',

  text: '#15171C',
  textDim: '#676B75',
  onInk: '#FFFFFF',

  ink: '#1E3A5F',
  inkSoft: '#E8EDF4',

  amber: '#E0892E',
  amberSoft: '#FBEEDC',
  // `amber` is 2.47:1 on the paper ground, so it is meant as a fill only. Where amber itself has
  // to be read - an icon, a word, a number - use this darker cast instead. It clears 4.5:1 on
  // `surface`, `bg`, `surfaceAlt` and the four opaque soft tints (`amberSoft`, `successSoft`,
  // `inkSoft`, `liveSoft`), not just the paper one, and fails on `placeholder` (4.16) and on the
  // translucent `locationSoft` (4.3 at best): the first value chosen passed on `bg` and failed at
  // 4.19 on `surfaceAlt`, which is exactly where the first thing built with it landed. Darkening `amber` itself was rejected
  // because it is the brand colour and appears on every screen.
  //
  // Checked 9 Dec 2026: the accent tone and amber Thumb draw this on `amberSoft` (4.84:1), and
  // the amber Btn, Avatar and capture screen put `text` on `amber`. `thin` and `locationSoft` are
  // defined here but not used anywhere in `src/` yet.
  //
  // Corrected 19 and 20 Dec 2026 (AGY audit): the sentence above used to claim every ground with
  // no exception, and was rewritten on 20 Dec. By the WCAG 2.1 formula it is 5.54 on `surface`,
  // 5.08 on `bg`, 4.84 on `amberSoft`, 4.76 on `successSoft`, 4.71 on `inkSoft` and 4.65 on
  // `surfaceAlt` and `liveSoft`, but 4.16 on `placeholder`. `locationSoft` is the one soft tint
  // that is not opaque (`location` at 18% alpha), so it has no ratio of its own; blended over each
  // opaque ground above it gives 4.3 over `surface`, 4.0 over `bg`, 3.7 to 3.8 over `surfaceAlt`
  // and the four opaque soft tints, and 3.3 over `placeholder` (one decimal: the second moves
  // with whether the blend is rounded to 8 bits first), so it fails over every one. Nothing in
  // `src/` draws this on `placeholder` or uses `locationSoft` at all today, so nothing fails; do
  // not put it on either as text.
  amberInk: '#955B1E',

  success: '#2E7D5B',
  successSoft: '#E3F1EA',

  live: '#C34437',
  liveSoft: '#FBE7E4',

  // The participant's own position marker on the coverage radar. Deliberately the blue every
  // map application uses for "you are here", so it reads as self without needing a label.
  // Added after the evaluation: PQ-2 could describe the old amber marker accurately ("several
  // dots", "the yellow thing") and still not know it meant them. Not for any other purpose.
  //
  // Corrected 10 Dec 2026 (AGY audit): the above is the intent; it is not true of this app. In
  // `src/`, `Radar` still draws the "me" dot in `amber`, and the only use of
  // `location` is the keyboard focus ring (`FOCUS` in `kit.tsx`).
  location: '#0071ED',
  locationSoft: 'rgba(0,113,237,0.18)',
};

export const R = { sm: 8, md: 12, lg: 16, xl: 22, pill: 999 };
export const S = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 };
