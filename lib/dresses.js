// The current book. Twelve pieces, three per category.
//
// Each piece carries THREE photographs, shown as a carousel in the lightbox:
//   /public/images/dresses/dress-01-1.jpg   full length
//   /public/images/dresses/dress-01-2.jpg   embellishment detail
//   /public/images/dresses/dress-01-3.jpg   back or movement
// ...through dress-12-3.jpg. All at 1200 x 1600 (3:4 portrait).
//
// `feature: true` marks the pieces the house is leading with — those tiles get
// a gilt frame and keep their caption visible instead of revealing it on hover.

const SHOTS = ['Full length', 'Embellishment detail', 'Back'];

/**
 * Builds the photograph slots for a piece.
 *
 *   frames('01', 'description')      three photographs (the default)
 *   frames('01', 'description', 1)   one photograph only
 *
 * Use a smaller number while you only have one shot of a piece — the carousel,
 * the arrows and the hover swap all disappear on their own.
 */
function frames(n, alt, count = 3) {
  return SHOTS.slice(0, count).map((label, i) => ({
    src: `/images/dresses/dress-${n}-${i + 1}.jpg`,
    label,
    alt: `${alt} — ${label.toLowerCase()}`,
  }));
}

export const CATEGORIES = ['Bridal', 'Formal', 'Party', 'Made-to-measure'];

export const DRESSES = [
  {
    id: 'zarnigar',
    name: 'Zarnigar',
    category: 'Bridal',
    fabric: 'Silk velvet, deep madder',
    work: 'Zardozi, dabka, kundan',
    note: 'A full bridal: shirt, lehenga and a double-bordered dupatta. The bodice carries the heaviest metal work in the book, laid over a hand-drawn motif rather than a transfer.',
    hours: '≈ 400 hours',
    frames: frames('01', 'Deep madder silk velvet bridal with heavy gold zardozi across the bodice'),
    feature: true,
  },
  {
    id: 'mehtab',
    name: 'Mehtab',
    category: 'Bridal',
    fabric: 'Raw silk, ivory',
    work: 'Pearl, crystal, tilla',
    note: 'Built for a nikkah. Pale on pale, so the light does the work — pearl and clear crystal only, with tilla thread holding the outline.',
    hours: '≈ 300 hours',
    frames: frames('02', 'Ivory raw silk bridal with pearl and crystal work'),
  },
  {
    id: 'shab-e-noor',
    name: 'Shab-e-Noor',
    category: 'Bridal',
    fabric: 'Jamawar, oxblood',
    work: 'Zardozi, naqshi, sequin',
    note: 'Woven jamawar ground with naqshi cut catching light from the side. The hem band is worked separately and joined, so it can be let down later.',
    hours: '≈ 360 hours',
    frames: frames('03', 'Oxblood jamawar bridal with naqshi and sequin hem band'),
  },
  {
    id: 'gulzar',
    name: 'Gulzar',
    category: 'Formal',
    fabric: 'Silk organza, pistachio',
    work: 'Thread, sequin, dabka',
    note: 'Light enough for a daytime mehndi. Thread work in three greens with dabka outlines, on an organza that holds its shape without lining.',
    hours: '≈ 140 hours',
    frames: frames('04', 'Pistachio silk organza formal with green thread and sequin work'),
  },
  {
    id: 'sarmaya',
    name: 'Sarmaya',
    category: 'Formal',
    fabric: 'Wool crepe, charcoal',
    work: 'Crystal, matte bead',
    note: 'Cut close, worked sparingly — a shoulder and cuff treatment only. Made for clients who want the fabric to read first.',
    hours: '≈ 90 hours',
    frames: frames('05', 'Charcoal wool crepe formal with crystal work at the shoulder'),
    feature: true,
  },
  {
    id: 'sadaf',
    name: 'Sadaf',
    category: 'Formal',
    fabric: 'Tissue, oyster',
    work: 'Pearl, dabka',
    note: 'Tissue takes a needle badly, so every pearl sits on a backed patch worked off the garment and joined by hand.',
    hours: '≈ 160 hours',
    frames: frames('06', 'Oyster tissue formal with pearl and dabka detailing'),
  },
  {
    id: 'chandni',
    name: 'Chandni',
    category: 'Party',
    fabric: 'Net, gunmetal',
    work: 'Crystal, sequin',
    note: 'Two layers of net over a slip, scattered densest at the hem so it moves. Nothing on the back above the waist.',
    hours: '≈ 110 hours',
    frames: frames('07', 'Gunmetal net party dress scattered with crystal and sequin'),
  },
  {
    id: 'aatish',
    name: 'Aatish',
    category: 'Party',
    fabric: 'Chiffon, ember',
    work: 'Bugle bead, thread',
    note: 'Bugle beads laid in lines that follow the drape rather than the grain, so the pattern breaks as you walk.',
    hours: '≈ 120 hours',
    frames: frames('08', 'Ember chiffon party dress with bugle bead lines'),
    feature: true,
  },
  {
    id: 'naqsh',
    name: 'Naqsh',
    category: 'Party',
    fabric: 'Georgette, black',
    work: 'Matte sequin, jet',
    note: 'All black, all matte. The pattern only appears when the light moves across it.',
    hours: '≈ 100 hours',
    frames: frames('09', 'Black georgette party dress with matte sequin and jet work'),
  },
  {
    id: 'rida',
    name: 'Rida',
    category: 'Made-to-measure',
    fabric: 'Chosen at consultation',
    work: 'To the drawing',
    note: 'Our open commission. You bring a reference or a description, we draw it, and you approve the drawing and the fabric before anything is cut.',
    hours: 'Quoted after the call',
    frames: frames('10', 'Made-to-measure commission, fabric and embellishment chosen at consultation'),
  },
  {
    id: 'barg',
    name: 'Barg',
    category: 'Made-to-measure',
    fabric: 'Silk, any ground',
    work: 'Aari, dabka',
    note: 'A leaf motif we rescale to the client — small and close for a petite frame, opened up across a longer shirt.',
    hours: '≈ 180 hours',
    frames: frames('11', 'Silk made-to-measure piece with an aari-worked leaf motif'),
    feature: true,
  },
  {
    id: 'silsila',
    name: 'Silsila',
    category: 'Made-to-measure',
    fabric: 'Katan silk',
    work: 'Zardozi to order',
    note: 'For clients remaking a mother\u2019s or grandmother\u2019s piece. Send photographs and we will match the work, not copy the cut.',
    hours: 'Quoted after the call',
    frames: frames('12', 'Katan silk made-to-measure piece with zardozi worked to order'),
  },
];

export const CRAFT = [
  {
    id: 'zardozi',
    name: 'Zardozi',
    note: 'Metal thread couched flat to the ground, then burnished.',
    img: '/images/craft/craft-01.jpg',
    alt: 'Macro photograph of gold zardozi metal thread couched onto velvet',
  },
  {
    id: 'dabka',
    name: 'Dabka',
    note: 'Coiled wire cut to length and stitched down like a bead.',
    img: '/images/craft/craft-02.jpg',
    alt: 'Macro photograph of coiled dabka wire stitched in rows',
  },
  {
    id: 'kundan',
    name: 'Kundan',
    note: 'Uncut stone seated in a bed of lac, set one at a time.',
    img: '/images/craft/craft-03.jpg',
    alt: 'Macro photograph of kundan stones set into a lac bed',
  },
  {
    id: 'aari',
    name: 'Aari',
    note: 'A hook worked from below the cloth — the fastest hand in the room.',
    img: '/images/craft/craft-04.jpg',
    alt: 'Macro photograph of aari hook embroidery worked on a frame',
  },
  {
    id: 'naqshi',
    name: 'Naqshi',
    note: 'Faceted metal cut that catches the light from the side.',
    img: '/images/craft/craft-05.jpg',
    alt: 'Macro photograph of faceted naqshi metal cut on silk',
  },
  {
    id: 'moti',
    name: 'Moti & sitara',
    note: 'Pearl and sequin, laid one by one to a drawn motif.',
    img: '/images/craft/craft-06.jpg',
    alt: 'Macro photograph of pearl and sequin work following a drawn motif',
  },
];
