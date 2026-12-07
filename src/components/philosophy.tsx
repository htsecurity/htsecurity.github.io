import { Code2, Cpu, HardDrive } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Reveal } from "./reveal";

const icons = [HardDrive, Cpu, Code2];

type PhilosophyProps = {
  locale?: Locale;
};

export function Philosophy({ locale = "es" }: PhilosophyProps) {
  const t = getDictionary(locale).philosophy;

  return (
    <section
      id="filosofia"
      className="relative overflow-hidden border-t border-white/8 py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet/7 blur-[140px]"
      />
      <div className="section-shell">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-signal">02</span>
            <span className="h-px w-10 bg-white/18" />
            <span className="eyebrow text-white/38">{t.eyebrow}</span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
          <Reveal>
            <h2 className="display-title text-[clamp(3.4rem,7.2vw,7.8rem)] font-medium">
              {t.titleLine1}
              <br />
              <span className="text-white/30">{t.titleLine2}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[470px] text-lg leading-8 text-white/48 lg:pb-3">
              {t.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-24">
          {t.principles.map((principle, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={principle.title} delay={index * 0.09}>
                <article className="group h-full rounded-[26px] border border-white/9 bg-white/[0.025] p-7 transition-colors duration-500 hover:border-signal/30 hover:bg-signal/[0.035] sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-signal transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="eyebrow text-white/22">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-12 text-2xl font-medium tracking-[-0.04em]">
                    {principle.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/43">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-[26px] border border-white/9 bg-[#0b1533] px-7 py-6 font-mono text-sm sm:flex-row sm:items-center sm:px-8">
            <code className="text-white/42">
              <span className="text-violet">while</span> (problem) {"{"} 
              <span className="text-signal">buildSomethingUseful</span>(); {"}"}
            </code>
            <span className="eyebrow text-white/25">{t.codePurpose}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}