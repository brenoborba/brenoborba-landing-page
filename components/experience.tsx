"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/constants";

export function Experience() {
  return (
    <section
      id="experience"
      className="w-full px-6 md:px-16 lg:px-[120px] py-16 lg:py-20"
    >
      <div className="max-w-[1200px] flex flex-col gap-7">
        <SectionHeader name="Experience" />

        <div className="flex flex-col">
          {experience.map((job, i) => (
            <motion.div
              key={job.company + job.period}
              className="flex gap-5 min-h-[180px] py-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {/* Timeline dot + line */}
              <div className="flex flex-col items-center w-6 shrink-0">
                <motion.div
                  className="w-3 h-3 rounded-full bg-primary mt-1.5"
                  whileInView={{ scale: [0.5, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                />
                <div className="flex-1 w-0.5 bg-border mt-1" />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-0 pb-6">
                <h3 className="font-mono text-lg font-bold text-foreground leading-snug">
                  {job.company}
                </h3>
                <p className="font-sans text-sm font-medium text-primary">
                  {job.role} · {job.period}
                </p>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-[640px]">
                  {job.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mt-1">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex px-2 py-1 bg-tag-bg border border-border rounded text-[10px] font-semibold font-mono text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
