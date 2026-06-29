"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  name: string;
  id?: string;
}

export function SectionHeader({ name, id }: SectionHeaderProps) {
  return (
    <motion.p
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="font-mono text-[13px] font-semibold text-muted tracking-[1px]"
    >
      {"// ─── "}
      {name.toUpperCase()}
      {" ───"}
    </motion.p>
  );
}
