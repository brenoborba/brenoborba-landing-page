"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/constants";

export function Projects() {
  return (
    <section
      id="projects"
      className="w-full px-6 md:px-16 lg:px-[120px] py-16 lg:py-20"
    >
      <div className="max-w-[1200px] flex flex-col gap-6">
        <SectionHeader name="Projects" />

        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            className={`flex flex-col gap-4 p-6 rounded-md ${
              project.featured
                ? "bg-transparent border border-primary"
                : "bg-card border border-border"
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <h3 className="font-mono text-xl font-bold text-foreground leading-snug">
              {project.name}
            </h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-[800px]">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className={`inline-flex px-3 py-1 bg-tag-bg border border-border rounded text-[11px] font-semibold font-mono ${
                    project.featured ? "text-primary" : "text-muted"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
