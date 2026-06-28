"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-20 bg-bg-soft">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono-ui text-sm text-accent mb-2">02. What I work with</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-10">
            Skills
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors"
            >
              <h3 className="font-mono-ui text-sm text-accent mb-4">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1.5 rounded-full text-sm bg-surface-2 text-text border border-border"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
