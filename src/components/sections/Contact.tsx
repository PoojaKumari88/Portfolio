"use client";

import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="py-18 sm:py-18 bg-bg-soft section-glow">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono-ui text-sm text-accent mb-2">04. What&apos;s next?</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-4">
            Get In Touch
          </h2>
          <p className="text-text-muted leading-relaxed mb-10">
            I&apos;m currently open to new opportunities and interesting projects.
            Whether you have a question or just want to say hi, my inbox is
            always open.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-mono-ui text-sm bg-gradient-to-r from-accent to-accent-2 text-white hover:opacity-90 transition-opacity"
          >
            <FiMail /> Say Hello
          </a>

          <div className="mt-10 flex items-center justify-center gap-6 text-text-muted">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
