"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingUrl, heroImages } from "@/lib/content";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % heroImages.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="home" className="hero frame" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="hero-title">Wo Bali am<br />schönsten ist.</h1>
          <p>Sieben Bungalows, ein offener Spa und herzliche Gastfreundschaft – oberhalb von Lovina, mit Blick auf das Meer.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={bookingUrl} target="_blank" rel="noreferrer">Aufenthalt buchen</a>
            <Link className="text-link" href="#hotel">Bungalows entdecken</Link>
          </div>
          <svg className="brand-wave" viewBox="0 0 240 30" fill="none" aria-hidden="true">
            <path d="M2 8C67 32 151 30 238 5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M2 15C74 34 160 29 238 12" stroke="currentColor" strokeWidth="0.7" />
          </svg>
        </motion.div>
      </div>
      <div className="hero-media" aria-live="off">
        {heroImages.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={index === current ? image.alt : ""}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(max-width: 800px) 100vw, 58vw"
            className={index === current ? "hero-image is-active" : "hero-image"}
            aria-hidden={index !== current}
          />
        ))}
      </div>
    </section>
  );
}
