"use client";

import { about } from "@/lib/content";
import { Section, SectionHeader, MotionDiv } from "./ui/Section";

export default function About() {
  return (
    <Section id="about">
      <SectionHeader title={about.title} subtitle={about.subtitle} />

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300 lg:col-span-3">
          {about.paragraphs.map((paragraph, index) => (
            <MotionDiv key={index} delay={index * 0.08}>
              <p>{paragraph}</p>
            </MotionDiv>
          ))}
        </div>

        <div className="lg:col-span-2">
          <MotionDiv delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="card-surface flex flex-col items-start p-5"
                >
                  <span className="text-3xl font-bold tracking-tight text-brand-indigo dark:text-white">
                    {item.value}
                  </span>
                  <span className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>
      </div>
    </Section>
  );
}
