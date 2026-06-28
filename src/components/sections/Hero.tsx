"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiGithub, FiLinkedin, FiInstagram, FiArrowDown } from "react-icons/fi";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "@/data/profile";

const ParticleField = dynamic(() => import("../ParticleField"), { ssr: false });

const socialIcons = [
  { key: "github", icon: FiGithub, href: profile.socials.github },
  { key: "linkedin", icon: FiLinkedin, href: profile.socials.linkedin },
  { key: "instagram", icon: FiInstagram, href: profile.socials.instagram },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden section-glow"
    >
      <ParticleField />

      <div className="mx-auto max-w-6xl w-full px-6 pt-24 pb-16 grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono-ui text-sm mb-4">
            Hi, There! 👋
          </p>
          <h1 className="font-display mt-8 sm:text-5xl md:text-4xl text-3xl leading-tight text-accent">
            {profile.name}.
          </h1>

          <div className="mt-8 max-w-xl text-3xl sm:text-5xl" >

            <span className="text-text">
              <Typewriter
                words={profile.roles}
                loop
                cursor
                cursorStyle=" |"
                typeSpeed={55}
                deleteSpeed={35}
                delaySpeed={1900}
              />
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-md font-mono-ui text-sm  bg-gradient-to-r from-accent to-accent-2 text-white hover:opacity-90 transition-opacity"
            >
              Resume
            </a>


            <div className="flex items-center gap-5">
              {socialIcons.map(({ key, icon: Icon, href }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="text-text-muted hover:text-accent transition-colors text-xl"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.6, delay: 0.15 }}
  className="hidden md:flex justify-center"
>
  <div className="relative flex items-center justify-center">
    <Image
      src="/hero-img.png" // Place the image in public/images/
      alt="Frontend Developer Illustration"
      width={400}
      height={400}
      priority
      className="object-contain drop-shadow-2xl"
    />
  </div>
</motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent transition-colors animate-bounce"
      >
        <FiArrowDown size={22} />
      </a>
    </section>
  );
}
