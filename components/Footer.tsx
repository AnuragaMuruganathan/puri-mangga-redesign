import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/#home" className="footer-brand" aria-label="Zur Startseite">
          <Image src="/images/logo.webp" width={280} height={130} alt="Puri Mangga" loading="lazy" />
        </Link>
        <nav className="footer-links" aria-label="Rechtliches und Kontakt">
          <Link href="/#kontakt">Kontakt</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
        <div className="footer-contact">
          <a href="tel:+6285237078944">+62 852 370 789 44</a>
          <span>Jalan Damai, Kayuputih, Lovina</span>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Puri Mangga</p>
      </div>
    </footer>
  );
}
