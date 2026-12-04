"use client";

import { focus } from "@/lib/content";
import { Section, SectionHeader, MotionDiv } from "./ui/Section";
import { Cpu, Settings, Map, Code, Megaphone, TrendingUp, Bot } from "lucide-react";

const icons = {
  Cpu,
  Settings,
  Map,
  Code,
  Megaphone,
  TrendingUp,
  Bot,
};

function FocusCard({ item, index, accent }) {
  const Icon = icons[item.icon] || Code;

  return (
    <MotionDiv delay={index * 0.07}>
      <div className="card-surface group h-full p-6">
        <div
          className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
            accent === "magenta"
              ? "bg-brand-magenta/10 text-brand-magenta dark:bg-brand-magenta/20"
              : "bg-brand-indigo/10 text-brand-indigo dark:bg-white/10 dark:text-white"
          } transition group-hover:scale-105`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h4 className="text-lg font-semibold text-brand-indigo dark:text-white">{item.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.text}</p>
      </div>
    </MotionDiv>
  );
}

function Group({ group, accent }) {
  return (
    <div>
      <p
        className={`mb-5 text-xs font-semibold uppercase tracking-wider ${
          accent === "magenta" ? "text-brand-magenta" : "text-brand-indigo dark:text-slate-300"
        }`}
      >
        {group.label}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {group.items.map((item, i) => (
          <FocusCard key={item.title} item={item} index={i} accent={accent} />
        ))}
      </div>
    </div>
  );
}

export default function Focus() {
  return (
    <Section id="focus">
      <SectionHeader title={focus.title} subtitle={focus.subtitle} />
      <div className="space-y-14">
        <Group group={focus.established} accent="indigo" />
        <Group group={focus.developing} accent="magenta" />
      </div>
    </Section>
  );
}
