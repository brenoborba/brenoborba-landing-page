"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { StatusDot } from "@/components/status-dot";
import { TerminalCursor } from "@/components/terminal-cursor";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/constants";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[780px] flex flex-col lg:flex-row gap-16 px-6 md:px-16 lg:px-[120px] py-16 lg:py-0 items-center"
    >
      {/* Theme toggle - top right */}
      <div className="absolute top-4 right-4 md:top-6 md:right-[120px]">
        <ThemeToggle />
      </div>

      <motion.div
        className="flex-1 flex flex-col gap-6 justify-center max-w-[560px]"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div className="flex flex-col gap-2" variants={item}>
          <p className="font-mono text-sm text-muted">
            {">"} {site.domain}
          </p>
          <p className="font-mono text-sm text-muted flex items-center gap-2">
            {">"} status:{" "}
            <span className="font-semibold text-primary">available</span>
            <StatusDot />
          </p>
        </motion.div>

        <motion.div className="h-6" variants={item} />

        <motion.h1
          className="font-mono text-[40px] md:text-[56px] font-extrabold text-foreground leading-[1.1] tracking-[-1px]"
          variants={item}
        >
          {site.name.toUpperCase()}
        </motion.h1>

        <motion.p
          className="font-mono text-xl md:text-2xl text-primary"
          variants={item}
        >
          {site.tagline}
          <TerminalCursor />
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 pt-4"
          variants={item}
        >
          <motion.a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1 px-7 py-3 bg-primary text-background font-mono text-sm font-semibold rounded-full hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-background">[</span>
            Get in touch
            <span className="text-secondary">]</span>
          </motion.a>

          <motion.a
            href="#projects"
            className="inline-flex items-center gap-1 px-7 py-3 border border-primary text-primary font-mono text-sm font-semibold rounded-full hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-primary">[</span>
            View projects
            <span className="text-secondary">]</span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Photo */}
      <motion.div
        className="flex-1 flex items-center justify-center max-w-[420px] w-full"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden border-2 border-border bg-card">
          <Image
            src="/photo.jpg"
            alt="Breno Borba"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 420px"
          />
        </div>
      </motion.div>
    </section>
  );
}
