import React, { useState, useRef, FormEvent } from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { suggestMessage } from '@/lib/inquiry';
import { apiRequest } from '@/lib/queryClient';

interface FormData {
  apartment: 'wohnung1' | 'wohnung2';
  name: string;
  email: string;
  phone: string;
  persons: number;
  arrival: string;
  departure: string;
  message: string;
  privacy: boolean;
}

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const de = language === 'de';
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const [fields, setFormData] = useState<FormData>({
    apartment: 'wohnung1',
    name: '',
    email: '',
    phone: '',
    persons: 2,
    arrival: '',
    departure: '',
    message: '',
    privacy: false,
  });

  // Solange der Gast das Nachrichtenfeld nicht selbst ändert, steht dort ein Vorschlag aus seinen Angaben
  const [ownMessage, setOwnMessage] = useState(false);

  // Wohnung 1 ist für höchstens 6 Personen, Wohnung 2 für höchstens 4
  const maxPersons = fields.apartment === 'wohnung2' ? 4 : 6;
  const withMax = (text: string) => text.replace('{max}', String(maxPersons));
  const formData = ownMessage ? fields : { ...fields, message: suggestMessage(fields, maxPersons, de) };

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (name === 'message') setOwnMessage(true);

    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  /** Prüft die Eingaben und gibt die gefundenen Fehler zurück */
  const validateForm = () => {
    const errors: Partial<Record<keyof FormData, string>> = {};

    // Validate required fields
    if (!formData.name) {
      errors.name = 'Name is required';
    }

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }

    if (!formData.persons || formData.persons < 1 || formData.persons > maxPersons) {
      errors.persons = withMax(t('personRange'));
    }

    if (!formData.arrival) {
      errors.arrival = 'Arrival date is required';
    } else {
      // Überprüfe, ob das Anreisedatum in der Vergangenheit liegt
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Setze Zeit auf 00:00:00 für einen fairen Vergleich

      const arrivalDate = new Date(formData.arrival);
      arrivalDate.setHours(0, 0, 0, 0);

      if (arrivalDate < today) {
        errors.arrival = t('pastDateSelected');
      }
    }

    if (!formData.departure) {
      errors.departure = 'Departure date is required';
    }

    // Validate dates
    if (formData.arrival && formData.departure) {
      const arrivalDate = new Date(formData.arrival);
      const departureDate = new Date(formData.departure);

      if (departureDate <= arrivalDate) {
        errors.departure = t('dateAfterArrival');
      }

      // Validate minimum stay (2 nights)
      const diffTime = Math.abs(departureDate.getTime() - arrivalDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays < 2) {
        errors.departure = t('minStayRequired');
      }

      // Überprüfe, ob das Abreisedatum in der Vergangenheit liegt
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Setze Zeit auf 00:00:00 für einen fairen Vergleich

      departureDate.setHours(0, 0, 0, 0);

      if (departureDate < today) {
        errors.departure = t('pastDateSelected');
      }
    }

    if (!formData.privacy) {
      errors.privacy = 'Privacy policy must be accepted';
    }

    setFormErrors(errors);
    return errors;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prüft, ob die Website auf einer Produktionsumgebung (z.B. Render) läuft
  const isProduction = () => {
    return window.location.hostname !== 'localhost' && !window.location.hostname.includes('replit.dev');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const errors = validateForm();

    if (Object.keys(errors).length === 0) {
      setIsSubmitting(true);

      try {
        if (isProduction()) {
          // Im Produktionsmodus: Formular direkt an Formspree senden
          const formspreeEndpoint = 'https://formspree.io/f/xzzrzepk'; // Ersetze DEINE_FORMSPREE_ID durch deine eigene ID

          const formData = new FormData(formRef.current as HTMLFormElement);

          const response = await fetch(formspreeEndpoint, {
            method: 'POST',
            body: formData,
            headers: {
              Accept: 'application/json',
            },
          });

          const data = await response.json();

          if (response.ok) {
            // Erfolgreiche Übermittlung via Formspree
            toast({
              title: t('inquirySent'),
              description: t('emailConfirmation'),
            });

            // Formular zurücksetzen
            if (formRef.current) {
              formRef.current.reset();
              setFormData({
                apartment: 'wohnung1',
                name: '',
                email: '',
                phone: '',
                persons: 2,
                arrival: '',
                departure: '',
                message: '',
                privacy: false,
              });
              setOwnMessage(false);
            }
          } else {
            // Formspree hat einen Fehler zurückgegeben
            toast({
              title: t('errorOccurred'),
              description: data.error || t('pleaseTryAgain'),
              variant: 'destructive',
            });
          }
        } else {
          // In der Entwicklungsumgebung: Lokalen API-Endpunkt verwenden
          const response = await apiRequest('POST', '/api/contact', formData);

          const data = await response.json();

          if (data.success) {
            // Erfolgreiche Übermittlung über lokale API
            toast({
              title: t('inquirySent'),
              description: t('emailConfirmation'),
            });

            // Formular zurücksetzen
            if (formRef.current) {
              formRef.current.reset();
              setFormData({
                apartment: 'wohnung1',
                name: '',
                email: '',
                phone: '',
                persons: 2,
                arrival: '',
                departure: '',
                message: '',
                privacy: false,
              });
              setOwnMessage(false);
            }
          } else {
            // Server hat einen Fehler zurückgegeben
            toast({
              title: t('errorOccurred'),
              description: data.message || t('pleaseTryAgain'),
              variant: 'destructive',
            });
          }
        }
      } catch (error) {
        console.error('Fehler beim Senden des Formulars:', error);
        toast({
          title: t('errorOccurred'),
          description: t('connectionError'),
          variant: 'destructive',
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Zeige den ersten Fehler an
      const firstError = Object.values(errors)[0];
      toast({
        title: t('validationError'),
        description: firstError,
        variant: 'destructive',
      });
    }
  };

  return (
    <section id="kontakt" className="relative">
      <div className="wrap pb-16 md:pb-28">
        <div className="card relative -mt-24 grid gap-10 p-6 md:-mt-28 md:p-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 className="text-leaf text-[clamp(1.7rem,1rem+2vw,2.75rem)]">{t('contactBooking')}</h2>
            <p className="mt-4 text-lg text-ink-soft">{t('contactText')}</p>
            <p className="mt-8 font-semibold">{language === 'de' ? 'Lieber direkt sprechen oder schreiben?' : 'Prefer to call or message us?'}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="tel:+4917670161454" className="btn btn-line whitespace-nowrap !px-5 text-leaf">
                <Phone size={18} aria-hidden="true" className="shrink-0" />
                +49 176 70161454
              </a>
              <a href="https://wa.me/4917670161454" target="_blank" rel="noopener noreferrer" className="btn btn-leaf whitespace-nowrap !px-5">
                <FaWhatsapp size={20} aria-hidden="true" className="shrink-0" />
                {language === 'de' ? 'WhatsApp öffnen' : 'Open WhatsApp'}
              </a>
            </div>
          </div>

          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-6">
              {/* Verstecktes Feld für Formspree, das die Ziel-E-Mail-Adresse festlegt */}
              <input type="hidden" name="_replyto" value="fewo.rossfeld@gmail.com" />

              {/* Verstecktes Feld für Formspree, das die E-Mail-Betreffzeile festlegt */}
              <input type="hidden" name="_subject" value="Neue Anfrage vom Ferienhaus Crailsheim-Roßfeld" />

              <div className="md:col-span-2">
                <label htmlFor="apartment" className="mb-2 block font-semibold">
                  {t('apartmentSelect')}
                </label>
                <select
                  id="apartment"
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleChange}
                  className="field"
                >
                  <option value="wohnung1">{t('apartment1')}</option>
                  <option value="wohnung2">{t('apartment2')}</option>
                </select>
              </div>

              <div>
                <label htmlFor="name" className="mb-2 block font-semibold">
                  {t('name')}
                  {t('required')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`field ${formErrors.name ? 'field-error' : ''}`}
                />
                {formErrors.name && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-semibold">
                  {t('email')}
                  {t('required')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`field ${formErrors.email ? 'field-error' : ''}`}
                />
                {formErrors.email && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block font-semibold">
                  {t('phone')} ({t('optional')})
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="persons" className="mb-2 block font-semibold">
                  {t('numPersons')}
                  {t('required')}
                </label>
                <input
                  type="number"
                  id="persons"
                  name="persons"
                  min="1"
                  max={maxPersons}
                  value={formData.persons}
                  onChange={handleChange}
                  required
                  className={`field ${formErrors.persons ? 'field-error' : ''}`}
                />
                <p className="mt-1.5 text-base text-ink-soft">{withMax(t('maxPersons'))}</p>
                {formErrors.persons && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.persons}</p>}
              </div>

              <div>
                <label htmlFor="arrival" className="mb-2 block font-semibold">
                  {t('arrivalDate')}
                  {t('required')}
                </label>
                <input
                  type="date"
                  id="arrival"
                  name="arrival"
                  value={formData.arrival}
                  onChange={handleChange}
                  required
                  className={`field ${formErrors.arrival ? 'field-error' : ''}`}
                />
                {formErrors.arrival && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.arrival}</p>}
              </div>

              <div>
                <label htmlFor="departure" className="mb-2 block font-semibold">
                  {t('departureDate')}
                  {t('required')}
                </label>
                <input
                  type="date"
                  id="departure"
                  name="departure"
                  value={formData.departure}
                  onChange={handleChange}
                  required
                  className={`field ${formErrors.departure ? 'field-error' : ''}`}
                />
                <p className="mt-1.5 text-base text-ink-soft">{t('minNights')}</p>
                {formErrors.departure && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.departure}</p>}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="mb-2 block font-semibold">
                  {t('message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={formData.message ? 10 : 4}
                  aria-describedby="message-hint"
                  value={formData.message}
                  onChange={handleChange}
                  className={`field ${formData.message ? 'min-h-[23rem] md:min-h-0' : ''}`}
                />
                {!ownMessage && (
                  <p id="message-hint" className="mt-1.5 text-base text-ink-soft">
                    {formData.message
                      ? de
                        ? 'Ein Vorschlag aus Ihren Angaben. Sie können den Text frei ändern.'
                        : 'A suggestion based on your details. Feel free to change the text.'
                      : de
                        ? 'Sobald Anreise, Abreise und Personenzahl feststehen, erscheint hier ein Textvorschlag.'
                        : 'Once arrival, departure and number of persons are set, a suggested text appears here.'}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    required
                    className="mt-1 h-5 w-5 shrink-0 accent-[var(--leaf)]"
                  />
                  <label htmlFor="privacy">
                    {t('privacy')}
                    {t('required')}
                  </label>
                </div>
                {formErrors.privacy && <p className="mt-1.5 text-base text-[#b3261e]">{formErrors.privacy}</p>}
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-leaf w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-10"
                >
                  {isSubmitting ? t('sending') + '...' : t('send')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
