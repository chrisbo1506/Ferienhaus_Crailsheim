interface Inquiry {
  apartment: 'wohnung1' | 'wohnung2';
  name: string;
  persons: number;
  arrival: string;
  departure: string;
}

/** Textvorschlag für die Nachricht. Leer, solange der Zeitraum oder die Personenzahl noch nicht stimmt. */
export function suggestMessage({ apartment, name, persons, arrival, departure }: Inquiry, maxPersons: number, de: boolean) {
  const from = new Date(arrival);
  const to = new Date(departure);
  const nights = Math.round((to.getTime() - from.getTime()) / 86_400_000);
  const count = Number(persons);
  // Beim Eintippen entstehen kurz Jahre wie 0002
  if (!(nights > 0) || from.getFullYear() < 2000 || !Number.isInteger(count) || count < 1 || count > maxPersons) return '';

  const date = (d: Date) =>
    d.toLocaleDateString(de ? 'de-DE' : 'en-GB', {
      day: de ? '2-digit' : 'numeric',
      month: de ? '2-digit' : 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  const number = apartment === 'wohnung2' ? 2 : 1;
  const alone = count === 1;
  const signature = name.trim() ? `\n${name.trim()}` : '';

  return de
    ? `Hallo Frau Boger,

${alone ? 'ich würde' : 'wir würden'} gerne die Wohnung ${number} vom ${date(from)} bis zum ${date(to)} (${nights} ${nights === 1 ? 'Nacht' : 'Nächte'}) für ${alone ? 'eine Person' : `${count} Personen`} mieten. Ist die Wohnung in diesem Zeitraum noch frei?

Über eine Rückmeldung ${alone ? 'freue ich mich' : 'freuen wir uns'}.

Viele Grüße${signature}`
    : `Hello Ms. Boger,

${alone ? 'I' : 'We'} would like to rent Apartment ${number} from ${date(from)} to ${date(to)} (${nights} ${nights === 1 ? 'night' : 'nights'}) for ${alone ? 'one person' : `${count} people`}. Is the apartment still available for these dates?

${alone ? 'I' : 'We'} look forward to hearing from you.

Kind regards${signature}`;
}
