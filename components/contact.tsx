"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { StatusDot } from "@/components/status-dot";
import { site } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id="contact"
      className="w-full px-6 md:px-16 lg:px-[120px] py-16 lg:py-20"
    >
      <div className="flex flex-col items-center gap-6 max-w-[600px] mx-auto text-center">
        <SectionHeader name="Contact" />

        <motion.p
          className="font-mono text-lg md:text-xl font-semibold text-foreground"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
        >
          $ echo &quot;Let&apos;s work together&quot;
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <motion.a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-5 py-2.5 border border-muted text-foreground font-mono text-[13px] font-semibold rounded-full hover:border-primary transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            [ GitHub ]
          </motion.a>

          <motion.a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-5 py-2.5 border border-muted text-foreground font-mono text-[13px] font-semibold rounded-full hover:border-primary transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            [ LinkedIn ]
          </motion.a>
        </motion.div>

        <motion.div
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-background border border-primary rounded-full"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <StatusDot />
          <span className="font-sans text-sm font-medium text-tag-text">
            {site.availability}
          </span>
        </motion.div>
      </div>

      <motion.p
        className="text-center font-mono text-xs text-muted mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        © {new Date().getFullYear()} {site.name}
      </motion.p>
    </section>
  );
}
