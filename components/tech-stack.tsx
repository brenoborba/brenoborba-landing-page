"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { techStack } from "@/lib/constants";

export function TechStack() {
  return (
    <section
      id="tech-stack"
      className="w-full px-6 md:px-16 lg:px-[120px] py-16 lg:py-20"
    >
      <div className="max-w-[1200px] flex flex-col gap-7">
        <SectionHeader name="Tech Stack" id="tech-stack" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStack.map((group, i) => (
            <motion.div
              key={group.category}
              className="flex flex-col gap-3.5 p-5 bg-card border border-border rounded-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <h3 className="font-mono text-[13px] font-bold text-primary tracking-[1px]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex px-2.5 py-1 bg-tag-bg border border-border rounded text-xs font-medium font-sans text-tag-text"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
