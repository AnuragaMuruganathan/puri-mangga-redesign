import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Impressum" };

const sections = [
  {
    title: "Anbieter und Verantwortlicher",
    content: <><p>Made Prima Melyani<br />Telefon Bali: +62 362 700 14 11</p><address>Puri Mangga<br />Jalan Damai, Kayuputih<br />Lovina, Nord-Bali<br />Indonesien</address></>,
  },
  {
    title: "Haftung für Inhalte",
    content: <p>Die Inhalte wurden mit größter Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität können wir jedoch keine Gewähr übernehmen. Wir sind für eigene Inhalte nach den allgemeinen Gesetzen verantwortlich, jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen. Bei Bekanntwerden konkreter Rechtsverletzungen entfernen wir entsprechende Inhalte umgehend.</p>,
  },
  {
    title: "Haftung für externe Links",
    content: <p>Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Verantwortlich ist stets der jeweilige Anbieter oder Betreiber. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte erkennbar. Bei Bekanntwerden von Rechtsverletzungen entfernen wir derartige Links umgehend.</p>,
  },
  {
    title: "Urheberrecht",
    content: <p>Texte, Bilder und Grafiken unterliegen dem Urheberrecht. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors. Downloads und Kopien sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.</p>,
  },
];

export default function ImpressumPage() {
  return (
    <>
      <main id="main-content" className="legal-main">
        <section className="legal-section">
          <div className="legal-inner">
            <div className="legal-intro">
              <h1>Impressum</h1>
              <div className="legal-photo">
                <Image src="/images/dining.webp" alt="Puri Mangga Resortgebäude und Garten" fill sizes="(max-width: 800px) 100vw, 34vw" loading="lazy" />
              </div>
            </div>
            <div className="legal-details">
              {sections.map((section) => (
                <details key={section.title}>
                  <summary>{section.title}</summary>
                  <div>{section.content}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
