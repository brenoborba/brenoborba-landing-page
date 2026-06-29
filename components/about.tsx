"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { StatusDot } from "@/components/status-dot";
import { about } from "@/lib/constants";

export function About() {
  return (
    <section
      id="about"
      className="w-full px-6 md:px-16 lg:px-[120px] py-16 lg:py-20"
    >
      <div className="max-w-[720px] flex flex-col gap-7">
        <SectionHeader name="About" />

        <motion.div
          className="flex gap-0 font-mono text-sm"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.015 } },
          }}
        >
          {/* Line numbers */}
          <div className="flex flex-col items-end gap-1 pr-3 select-none">
            {Array.from(
              { length: about.lines.length + 6 },
              (_, i) => i + 1,
            ).map((n) => (
              <span key={n} className="text-[13px] text-muted/40 leading-[1.7]">
                {n}
              </span>
            ))}
          </div>

          {/* Code content */}
          <div className="flex flex-col gap-1 overflow-x-auto min-w-0">
            {/* Comment block */}
            {about.lines.map((line) => (
              <motion.span
                key={line}
                className="text-muted leading-[1.7] whitespace-pre"
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1 },
                }}
              >
                {line}
              </motion.span>
            ))}

            <span className="h-2" />

            {/* const breno = {...} */}
            <motion.span
              className="text-foreground leading-[1.7]"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              const breno = {"{"}
            </motion.span>
            <motion.span
              className="text-foreground leading-[1.7]"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              {"  "}location: &quot;{about.object.location}&quot;,
            </motion.span>
            <motion.span
              className="text-foreground leading-[1.7]"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              {"  "}languages: {JSON.stringify(about.object.languages)},
            </motion.span>
            <motion.span
              className="text-foreground leading-[1.7] flex items-center gap-1.5"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              {"  "}availability: <StatusDot />
              <span className="text-primary">
                {String(about.object.availability)}
              </span>
            </motion.span>
            <motion.span
              className="text-foreground leading-[1.7]"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              {"}"}
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
