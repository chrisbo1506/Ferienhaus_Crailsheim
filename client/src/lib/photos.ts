// Webversionen der Fotos aus /img, erzeugt in zwei Größen (längste Seite 800 und 1600 px, Titelbilder zusätzlich 2400 px).
// Wert: Breite und Höhe der großen Version.
export const photos = {
  'w1-bad-1': [1205, 1600],
  'w2-bad-1': [924, 1386],
  'w1-bad-2': [1321, 1600],
  'w2-bad-2': [1067, 1600],
  'w2-dachterrasse-1': [1600, 1067],
  'w2-dachterrasse-2': [1600, 1067],
  'w2-eingang': [1067, 1600],
  // Zuschnitt ohne Nachbargrundstück
  'haus-aussen': [1145, 1353],
  // Hof, Garten und Haus. Das Nachbargrundstück ist durch Hecke, Bäume und Himmel ersetzt
  'haus-garten': [1600, 1135],
  'haus-eingangsbereich-haus': [1200, 1600],
  'w1-eingangsbereich-wohnung': [1600, 1200],
  'w1-flur': [1245, 1600],
  'w2-flur': [900, 1600],
  'w1-kueche-1': [1200, 1600],
  'w1-kueche-2': [1200, 1600],
  'w1-kueche-3': [1600, 1200],
  'w2-kueche-1': [1067, 1600],
  'w2-kueche-2': [1067, 1600],
  'w2-kueche-3': [971, 1600],
  'w2-schlafzimmer-1': [900, 1600],
  'w2-schlafzimmer-2': [1066, 1600],
  'w2-schlafzimmer-3': [1067, 1600],
  'w2-toilet': [1066, 1600],
  'w1-toilette': [1200, 1600],
  'w1-wohnzimmer': [1600, 1200],
  'w2-wohnzimmer-1': [1600, 1067],
  'w1-wohnzimmer-2': [1067, 1600],
  'w2-wohnzimmer-2': [1600, 900],
  'w1-wohnzimmer-3': [1067, 1600],
  'w2-wohnzimmer-3': [900, 1600],
  'w1-wohnzimmer-4': [1600, 1067],
  'w2-wohnzimmer-4': [1067, 1600],
  'w1-braunes-zimmer-1': [1600, 1200],
  'w1-braunes-zimmer-2': [1200, 1600],
  'w1-braunes-zimmer-3': [1600, 1067],
  'w2-kleines-zimmer': [1067, 1600],
  'w1-schwarzes-zimmer-1': [1600, 1067],
  'w1-schwarzes-zimmer-2': [1067, 1600],
  'w1-weisses-zimmer-1': [1067, 1600],
  'w1-weisses-zimmer-2': [1600, 1067],
  'w1-weisses-zimmer-3': [1600, 1067],
  'w1-weisses-zimmer-4': [1600, 1067],
} as const;

export type PhotoId = keyof typeof photos;

export const photoUrl = (id: PhotoId, size: 800 | 1600 | 2400) =>
  `${import.meta.env.BASE_URL}img/web/${id}-${size}.webp`;

/** Breite der 2400er Version, soweit vorhanden */
export const largeWidths: Partial<Record<PhotoId, number>> = {
  'haus-garten': 2400,
  'w1-wohnzimmer-4': 2304,
  'w2-dachterrasse-2': 2304,
};
