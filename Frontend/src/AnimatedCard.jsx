// src/components/AnimatedCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function AnimatedCard({ children, index = 0 }) {
  const variants = {
    offscreen: { y: 120, opacity: 0, scale: 0.98 },
    onscreen: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: -2,
      transition: {
        type: "spring",
        bounce: 0.25,
        duration: 0.7,
        delay: index * 0.06,
      },
    },
  };

  return (
    <motion.div
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.4 }}
      variants={variants}
      style={{ width: "100%", height: "100%" }}
    >
      {children}
    </motion.div>
  );
}
