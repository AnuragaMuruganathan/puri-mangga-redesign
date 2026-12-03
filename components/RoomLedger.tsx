"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { rooms } from "@/lib/content";

export function RoomLedger() {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();
  const room = rooms[selected];

  return (
    <div className="room-ledger">
      <div className="room-stage">
        <div className="room-image-wrap">
          <AnimatePresence initial={false}>
            <motion.div
              className="room-image-motion"
              key={room.image}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <Image src={room.image} alt={`${room.name} in Puri Mangga`} fill sizes="(max-width: 800px) 100vw, 55vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="room-details" aria-live="polite">
          <h3>{room.name}</h3>
          <p>{room.description}</p>
          <ul>
            {room.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
      </div>
      <div className="room-selector" aria-label="Bungalow auswählen">
        {rooms.map((item, index) => (
          <button
            type="button"
            key={item.name}
            className={selected === index ? "is-selected" : ""}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
