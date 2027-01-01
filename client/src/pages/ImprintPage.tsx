import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const ImprintPage: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="bg-white">
      <div className="wrap band">
        <div className="legal max-w-3xl">
          <h1>
            {language === 'de' ? 'Impressum' : 'Legal Notice'}
          </h1>

          {language === 'de' ? (
            // Deutsche Version
            <div className="space-y-6 text-ink">
              <section>
                <h2 className="text-xl font-semibold mb-3">Angaben gemäß § 5 DDG</h2>
                <p className="mb-3">
                  Claudia Boger<br />
                  Im Schanzbuck 48<br />
                  74564 Crailsheim-Roßfeld
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Kontakt</h2>
                <p className="mb-3">
                  Telefon: <a href="tel:+4917670161454">+49 176 70161454</a><br />
                  E-Mail: fewo.rossfeld@gmail.com
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
                <p className="mb-3">
                  Claudia Boger<br />
                  Im Schanzbuck 48<br />
                  74564 Crailsheim-Roßfeld
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Haftung für Inhalte</h2>
                <p className="mb-3">
                  Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach Art. 8 des Digital Services Act (Verordnung (EU) 2022/2065) sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
                <p className="mb-3">
                  Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Haftung für Links</h2>
                <p className="mb-3">
                  Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                </p>
                <p className="mb-3">
                  Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Urheberrecht</h2>
                <p className="mb-3">
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                </p>
                <p className="mb-3">
                  Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
                </p>
                <p className="mb-3">
                  Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                </p>
              </section>
              
            </div>
          ) : (
            // Englische Version
            <div className="space-y-6 text-ink">
              <section>
                <h2 className="text-xl font-semibold mb-3">Information according to § 5 DDG</h2>
                <p className="mb-3">
                  Claudia Boger<br />
                  Im Schanzbuck 48<br />
                  74564 Crailsheim-Roßfeld
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Contact</h2>
                <p className="mb-3">
                  Phone: <a href="tel:+4917670161454">+49 176 70161454</a><br />
                  Email: fewo.rossfeld@gmail.com
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Responsible for content according to § 18 Abs. 2 MStV</h2>
                <p className="mb-3">
                  Claudia Boger<br />
                  Im Schanzbuck 48<br />
                  74564 Crailsheim-Roßfeld
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Liability for Content</h2>
                <p className="mb-3">
                  As a service provider, we are responsible for our own content on these pages in accordance with general law. According to Art. 8 of the Digital Services Act (Regulation (EU) 2022/2065), however, we as service providers are not obligated to monitor transmitted or stored third-party information or to research circumstances that indicate illegal activity.
                </p>
                <p className="mb-3">
                  Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the time of knowledge of a specific legal violation. Upon becoming aware of such legal violations, we will remove this content immediately.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Liability for Links</h2>
                <p className="mb-3">
                  Our offer contains links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the content of the linked pages.
                </p>
                <p className="mb-3">
                  The linked pages were checked for possible legal violations at the time of linking. Illegal contents were not recognizable at the time of linking. However, a permanent content control of the linked pages is not reasonable without concrete evidence of a legal violation. If we become aware of any legal violations, we will remove such links immediately.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-semibold mb-3">Copyright</h2>
                <p className="mb-3">
                  The content and works on these pages created by the site operators are subject to German copyright law. The duplication, processing, distribution, and any kind of utilization outside the limits of copyright require the written consent of the respective author or creator.
                </p>
                <p className="mb-3">
                  Downloads and copies of this site are only permitted for private, non-commercial use. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such.
                </p>
                <p className="mb-3">
                  Should you nevertheless become aware of a copyright infringement, please inform us accordingly. Upon becoming aware of legal violations, we will remove such content immediately.
                </p>
              </section>
              
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImprintPage;