"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { hero, site } from "@/lib/content";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background graphics */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-magenta/10 blur-3xl dark:bg-brand-magenta/15" />
        <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-brand-teal/10 blur-3xl dark:bg-brand-teal/15" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-indigo/5 blur-2xl dark:bg-white/5" />
        <div className="noise absolute inset-0 opacity-40 dark:opacity-20" />
      </div>

      <div className="container-page relative grid items-center gap-12 py-20 md:grid-cols-2 md:py-28 lg:gap-16">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-xl">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-brand-magenta/20 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-magenta shadow-sm backdrop-blur dark:border-brand-magenta/30 dark:bg-slate-900/70"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 whitespace-pre-line text-4xl font-bold leading-[1.15] tracking-tight text-brand-indigo sm:text-5xl lg:text-[3.25rem] dark:text-white"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {hero.intro}
          </motion.p>

          <motion.div variants={item} className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 text-brand-teal" />
            <span>{site.location}</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="font-medium text-slate-700 dark:text-slate-200">{site.company}</span>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#experience" className="btn-secondary">
              {hero.secondaryCta}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-magenta/20 via-transparent to-brand-teal/20 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-6 shadow-2xl backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/80">
              <img
                src="/logo-banner.svg"
                alt="AI with Asif — asifurrahmanhridoy.com"
                className="w-full max-w-sm animate-float"
              />
            </div>
            {/* Decorative floating orbs */}
            <div className="absolute -right-3 -top-3 h-16 w-16 animate-pulse-soft rounded-2xl bg-brand-magenta/20 blur-sm dark:bg-brand-magenta/30" />
            <div className="absolute -bottom-4 -left-4 h-20 w-20 animate-float rounded-full bg-brand-teal/15 blur-md dark:bg-brand-teal/25" style={{ animationDelay: "1.5s" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
