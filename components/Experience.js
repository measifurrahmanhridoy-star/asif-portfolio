"use client";

import { experience } from "@/lib/content";
import { Section, SectionHeader, MotionDiv } from "./ui/Section";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <Section id="experience" dark>
      <SectionHeader title={experience.title} subtitle={experience.subtitle} />

      <div className="relative space-y-0">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-brand-magenta via-brand-teal to-transparent md:left-[23px]" />

        {experience.items.map((item, index) => (
          <MotionDiv key={item.role} delay={index * 0.1}>
            <div className="relative flex gap-6 pb-10 last:pb-0">
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-magenta/30 bg-white shadow-sm dark:border-brand-magenta/40 dark:bg-slate-900 md:h-12 md:w-12">
                <Briefcase className="h-4 w-4 text-brand-magenta md:h-5 md:w-5" />
              </div>
              <div className="card-surface flex-1 p-5 md:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-brand-indigo dark:text-white">
                    {item.role}
                  </h3>
                  <span className="rounded-full bg-brand-teal/10 px-2.5 py-0.5 text-xs font-semibold text-brand-teal dark:bg-brand-teal/20">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-brand-magenta">{item.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}
