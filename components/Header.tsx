"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingUrl, navigation } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    const contact = document.getElementById("kontakt");
    if (contact) observer.observe(contact);

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/#home" className="brand" aria-label="Puri Mangga Startseite" onClick={() => setOpen(false)}>
          <Image src="/images/logo.webp" width={280} height={130} alt="Puri Mangga Sea View Resort & Spa" priority />
        </Link>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={pathname === "/" && active === item.id ? "active" : ""}
              aria-current={pathname === "/" && active === item.id ? "location" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a href={bookingUrl} target="_blank" rel="noreferrer" className="nav-book">
            Buchen
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={open ? "menu-lines is-open" : "menu-lines"} aria-hidden="true"><i /><i /></span>
          <span>{open ? "Schließen" : "Menü"}</span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile Navigation"
            initial={reduceMotion ? false : { y: -8 }}
            animate={{ y: 0 }}
            exit={reduceMotion ? { y: 0 } : { y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {navigation.map((item) => (
              <Link key={item.id} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/#kontakt" onClick={() => setOpen(false)}>Kontakt</Link>
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="mobile-book" onClick={() => setOpen(false)}>
              Aufenthalt buchen
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
