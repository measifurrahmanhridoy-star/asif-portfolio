"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function Section({ id, className, children, dark = false }) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding relative overflow-hidden",
        dark ? "bg-slate-50 dark:bg-slate-900/40" : "bg-white dark:bg-slate-950",
        className
      )}
    >
      <div className="container-page relative z-10">{children}</div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, center = false }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className={cn("mb-12 max-w-2xl", center && "mx-auto text-center")}
    >
      <h2 className="text-3xl font-bold tracking-tight text-brand-indigo sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function MotionDiv({ children, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
