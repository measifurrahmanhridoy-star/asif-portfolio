"use client";

import { skills } from "@/lib/content";
import { Section, SectionHeader, MotionDiv } from "./ui/Section";
import { Check } from "lucide-react";

export default function Skills() {
  return (
    <Section id="skills" dark>
      <SectionHeader title={skills.title} subtitle={skills.subtitle} />

      <div className="grid gap-6 md:grid-cols-3">
        {skills.groups.map((group, gi) => (
          <MotionDiv key={group.name} delay={gi * 0.1}>
            <div className="card-surface h-full p-6">
              <h3 className="text-base font-semibold text-brand-indigo dark:text-white">
                {group.name}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-teal/15 text-brand-teal">
                      <Check className="h-3 w-3" />
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}
