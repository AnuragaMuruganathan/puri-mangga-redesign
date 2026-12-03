import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { RoomLedger } from "@/components/RoomLedger";
import { activities, bookingUrl, rates, treatments } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <Hero />

        <section id="hotel" className="frame section-pad hotel-section" aria-labelledby="hotel-title">
          <div className="section-shell">
            <div className="section-heading heading-split">
              <h2 id="hotel-title">Ihr Zuhause unter Palmen.</h2>
              <p>Balinesische Architektur, westlicher Komfort und eine persönliche Atmosphäre. Wählen Sie Ihren Bungalow.</p>
            </div>
            <RoomLedger />
          </div>
        </section>

        <section id="spa" className="frame section-pad spa-section" aria-labelledby="spa-title">
          <div className="spa-grid">
            <div className="spa-copy">
              <h2 id="spa-title">Willkommen im offenen Wellness-Tempel.</h2>
              <p>Traditionelle Behandlungen inmitten der Natur. Jede Anwendung beginnt mit einem Fußbad und balinesischem Tee.</p>
              <ul className="treatment-list">
                {treatments.map((treatment) => <li key={treatment}>{treatment}</li>)}
              </ul>
              <Link href="#kontakt" className="text-link">Behandlung anfragen</Link>
            </div>
            <div className="spa-visuals">
              <div className="spa-main-image">
                <Image src="/images/spa.webp" alt="Blütenbad im offenen Spa von Puri Mangga" fill sizes="(max-width: 800px) 100vw, 38vw" loading="lazy" />
              </div>
              <div className="spa-side-images">
                <div>
                  <Image src="/images/spa-treatment.webp" alt="Behandlungsraum im Garten" fill sizes="(max-width: 800px) 50vw, 18vw" loading="lazy" />
                </div>
                <div>
                  <Image src="/images/spa-detail.webp" alt="Balinesische Gastfreundschaft im Spa" fill sizes="(max-width: 800px) 50vw, 18vw" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="yoga" className="frame yoga-section" aria-labelledby="yoga-title">
          <div className="yoga-media">
            <Image src="/images/yoga-seaview.webp" alt="Yoga im Bale mit Blick über Palmen und Meer" fill sizes="100vw" loading="lazy" />
          </div>
          <div className="yoga-content">
            <h2 id="yoga-title">Yoga, das Körper und Geist verbindet.</h2>
            <p>Guru Made und seine Familie begleiten Anfänger und Fortgeschrittene im offenen Yoga Bale – umgeben von Natur und Meerblick.</p>
            <ul className="yoga-list">
              <li>Healing Yoga</li>
              <li>Water Healing Yoga</li>
              <li>Ganzheitliche Heilmassagen</li>
            </ul>
          </div>
        </section>

        <section id="tauchen" className="frame diving-section" aria-labelledby="diving-title">
          <div className="diving-media">
            <Image src="/images/diving.webp" alt="Tauchgang an Balis Korallenriffen" fill sizes="(max-width: 800px) 100vw, 42vw" loading="lazy" />
          </div>
          <div className="diving-copy">
            <h2 id="diving-title">Balis Unterwasserwelt entdecken.</h2>
            <p>Mit dem PADI Five Star Arrows Dive Center in Lovina starten Sie sicher zu Schnorchel- und Tauchausflügen.</p>
            <p>Theorie und Pooltraining können auf Wunsch direkt im Infinity Pool des Resorts stattfinden.</p>
            <Link href="#kontakt" className="text-link">Tauchausflug anfragen</Link>
          </div>
          <div className="course-panel">
            <h3>PADI Kurse</h3>
            <ul>
              <li>Open Water</li>
              <li>Advanced Open Water</li>
              <li>Emergency First Response</li>
              <li>Rescue Dive</li>
              <li>Dive Master</li>
            </ul>
          </div>
        </section>

        <section id="aktivitaeten" className="frame section-pad activities-section" aria-labelledby="activities-title">
          <div className="section-shell activities-shell">
            <div className="section-heading heading-split">
              <h2 id="activities-title">Der Norden. Ganz nach Ihren Wünschen.</h2>
              <p>Individuelle Tagesausflüge mit klimatisiertem Auto und englischsprachigen Guides.</p>
            </div>
            <div className="activity-grid">
              {activities.map((activity) => (
                <div key={activity.name} className={`activity-tile ${activity.className}`}>
                  <Image src={activity.image} alt={activity.name} fill sizes="(max-width: 800px) 50vw, 33vw" loading="lazy" />
                  <h3>{activity.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="preise" className="frame section-pad prices-section" aria-labelledby="prices-title">
          <div className="section-shell">
            <div className="section-heading heading-split">
              <h2 id="prices-title">Preise 2026 / 2027</h2>
              <p>Pro Villa und Nacht, inklusive Steuern und reichhaltigem Frühstück à la carte.</p>
            </div>
            <div className="price-layout">
              <div className="rate-board">
                <table>
                  <thead>
                    <tr><th scope="col">Unterkunft</th><th scope="col">Nebensaison</th><th scope="col">Hauptsaison</th></tr>
                  </thead>
                  <tbody>
                    {rates.map((rate) => (
                      <tr key={rate.name}><th scope="row">{rate.name}</th><td>{rate.low}</td><td>{rate.high}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="season-note">Nebensaison: 16.10.–01.05. / Hauptsaison: 02.05.–15.10.</p>
              </div>
              <div className="price-side">
                <div>
                  <h3>Das ganze Resort</h3>
                  <p>Exklusiv für Familien und Gruppen mit bis zu 22 Personen. Sieben Nächte inklusive Frühstück. Preis auf Anfrage.</p>
                </div>
                <div>
                  <h3>Airport Transfer</h3>
                  <p>Denpasar oder Flughafen: 75 € pro Fahrzeug für bis zu vier Personen. Jede weitere Person: 15 €.</p>
                </div>
              </div>
            </div>
            <div className="price-actions">
              <a className="button button-primary" href="/files/puri-mangga-preise-2026-2027.pdf" target="_blank" rel="noreferrer">Vollständige Preisliste</a>
              <details className="cancellation">
                <summary>Stornobedingungen</summary>
                <div>
                  <p>Bis drei Wochen vor Ankunft: 15 % / zwei Wochen: 25 % / eine Woche: 50 %.</p>
                  <p>Innerhalb von 24 Stunden, bei Nichterscheinen oder während des Aufenthalts: 100 % des Gesamtpreises.</p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section id="kontakt" className="frame contact-section" aria-labelledby="contact-title">
          <div className="contact-inner">
            <div className="contact-copy">
              <h2 id="contact-title">Sie kommen als Gast und gehen als Freund.</h2>
              <p>Ihr Aufenthalt im Norden Balis beginnt hier. Wir beraten Sie persönlich zu Bungalows, Transfers und Ausflügen.</p>
              <a className="button button-gold" href={bookingUrl} target="_blank" rel="noreferrer">Jetzt Aufenthalt buchen</a>
            </div>
            <div className="contact-media">
              <Image src="/images/pool.webp" alt="Infinity Pool und balinesischer Garten in Puri Mangga" fill sizes="(max-width: 800px) 100vw, 28vw" loading="lazy" />
            </div>
            <div className="contact-details">
              <div>
                <h3>Puri Mangga</h3>
                <address>Jalan Damai, Kayuputih<br />Lovina, Nord-Bali<br />Indonesien</address>
              </div>
              <div>
                <h3>Made Prima Melyani</h3>
                <p>Hotel-Manager</p>
                <a href="tel:+6285237078944">+62 852 370 789 44</a>
                <a href="https://wa.me/6285237078944" target="_blank" rel="noreferrer">Per WhatsApp anfragen</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
