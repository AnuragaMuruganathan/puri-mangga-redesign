import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Datenschutz" };

const sections = [
  {
    title: "Verantwortliche Stelle",
    content: <><p>Hans Mantler<br />Telefon: +49 9963 9433823<br />Mobil: +49 172 7117488</p><p>Die Kontaktdaten des Websitebetreibers finden Sie im <Link href="/impressum">Impressum</Link>.</p></>,
  },
  {
    title: "Datenerfassung und Ihre Rechte",
    content: <><p>Personenbezogene Daten werden nur verarbeitet, soweit dies zur Bereitstellung der Website oder zur Bearbeitung Ihrer Anfrage erforderlich ist. Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten Daten sowie auf Berichtigung, Sperrung oder Löschung.</p><p>Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Zudem besteht ein Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.</p></>,
  },
  {
    title: "Hosting und Server-Logs",
    content: <p>Beim Aufruf der Website kann der Hosting-Anbieter technisch erforderliche Server-Logdaten verarbeiten. Dazu gehören Browsertyp, Betriebssystem, Referrer-URL, Hostname, Uhrzeit der Anfrage und IP-Adresse. Die Verarbeitung dient der sicheren und fehlerfreien Bereitstellung der Website. Eine Zusammenführung mit anderen Datenquellen erfolgt nicht.</p>,
  },
  {
    title: "Kontaktaufnahme und Buchung",
    content: <><p>Bei einer Anfrage per Telefon oder WhatsApp verarbeiten wir die von Ihnen mitgeteilten Daten zur Bearbeitung Ihres Anliegens. Eine Weitergabe ohne Ihre Einwilligung erfolgt nicht.</p><p>Der Buchungslink führt zum externen Buchungssystem Cubilis. Für die dortige Datenverarbeitung gelten die Hinweise des jeweiligen Anbieters.</p></>,
  },
  {
    title: "Cookies und externe Dienste",
    content: <><p>Diese Website setzt keine Analyse- oder Marketing-Cookies und bindet keine Social-Media-Plugins ein. Die Übertragung erfolgt verschlüsselt über HTTPS.</p><p>Beim Öffnen externer Buchungs-, Karten- oder WhatsApp-Links gelten die Datenschutzbestimmungen des jeweiligen Dienstes.</p></>,
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <main id="main-content" className="legal-main">
        <section className="legal-section">
          <div className="legal-inner">
            <div className="legal-intro">
              <h1>Datenschutz</h1>
              <div className="legal-photo">
                <Image src="/images/resort-garden.webp" alt="Reisterrassen rund um Puri Mangga" fill sizes="(max-width: 800px) 100vw, 34vw" loading="lazy" />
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
