"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="py-4 sm:py-4">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono-ui text-sm text-accent mb-2">01. Get to know me</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-10">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            {profile.about.paragraphs.map((p, i) => (
              <p key={i} className="text-text-muted leading-relaxed text-base sm:text-lg">
                {p}
              </p>
            ))}

            <div className="flex items-center gap-2 font-mono-ui text-sm text-text-muted pt-2">
              <span className="text-accent">📍</span> {profile.location}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-3 sm:grid-cols-1 gap-4"
          >
            {profile.about.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-lg border border-border bg-surface p-5 text-center sm:text-left"
              >
                <p className="font-display font-extrabold text-2xl sm:text-3xl gradient-text">
                  {h.value}
                </p>
                <p className="font-mono-ui text-xs sm:text-sm text-text-muted mt-1">
                  {h.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
