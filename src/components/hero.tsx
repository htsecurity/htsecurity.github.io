"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MouseEvent } from "react";
import { ArrowDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { GitHubIcon } from "./brand";
import { MagneticLink } from "./magnetic-link";

type HeroProps = {
  projectCount: number;
  totalStars: number;
};

export function Hero({ projectCount, totalStars }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  function handleStageMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function resetStage() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden pt-[76px]"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-24 -left-40 -z-10 size-[30rem] rounded-full bg-acid/7 blur-[120px]"
      />

      <div className="section-shell grid items-center gap-10 py-16 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[1.06fr_.94fr] lg:py-10">
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] py-2 pr-4 pl-3"
          >
            <span className="relative flex size-2">
              <span className="pulse-dot absolute inline-flex size-full rounded-full bg-acid" />
              <span className="relative inline-flex size-2 rounded-full bg-acid" />
            </span>
            <span className="eyebrow text-white/65">
              {projectCount} proyectos · Código abierto
            </span>
          </motion.div>

          <h1 className="display-title w-full max-w-[850px] text-[clamp(3rem,6.7vw,7.2rem)] font-medium">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                Pequeñas apps.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span
                className="text-gradient block"
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 0.29,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                Grandes superpoderes.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-7 max-w-[590px] text-base leading-7 text-white/58 sm:text-lg sm:leading-8"
          >
            Herramientas nativas y abiertas para macOS, PS5 y desarrolladores.
            Diseñadas para resolver problemas reales. Sin suscripciones, sin
            telemetría y sin humo.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <MagneticLink
              href="#proyectos"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-acid px-7 text-sm font-semibold text-[#11140d]"
            >
              Explorar proyectos
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
            </MagneticLink>
            <MagneticLink
              href="https://github.com/htsecurity"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/14 bg-white/[0.035] px-7 text-sm font-medium text-white"
            >
              <GitHubIcon className="size-[18px]" />
              Ver en GitHub
              <ArrowUpRight className="size-4 text-white/45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acid" />
            </MagneticLink>
          </motion.div>

          <motion.dl
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-5"
          >
            <div>
              <dt className="eyebrow text-white/32">Proyectos propios</dt>
              <dd className="mt-2 text-2xl font-medium tracking-[-0.04em]">
                {String(projectCount).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/32">GitHub stars</dt>
              <dd className="mt-2 text-2xl font-medium tracking-[-0.04em]">
                {totalStars}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-white/32">Filosofía</dt>
              <dd className="mt-2 text-2xl font-medium tracking-[-0.04em]">
                Local<span className="text-acid">.</span>first
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="hero-stage relative mx-auto h-[520px] w-full max-w-[620px] sm:h-[610px] lg:h-[650px]"
          onMouseMove={handleStageMove}
          onMouseLeave={resetStage}
          aria-label="Composición con capturas reales de HTransferPS5, sbtfix y MacVibe"
          role="img"
        >
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/12 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="orbit absolute top-1/2 left-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10"
          >
            <span className="eyebrow absolute top-[12%] left-[8%] rounded-full border border-white/10 bg-[#11130f] px-3 py-2 text-acid">
              Swift
            </span>
            <span className="eyebrow absolute right-[1%] bottom-[28%] rounded-full border border-white/10 bg-[#11130f] px-3 py-2 text-violet">
              Python
            </span>
          </div>
          <div
            aria-hidden="true"
            className="orbit-reverse absolute top-1/2 left-1/2 size-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/7"
          />

          <motion.div
            style={reduceMotion ? undefined : { rotateX, rotateY }}
            className="absolute inset-0 transform-3d"
          >
            <div className="glass float-slow absolute top-[24%] left-[2%] w-[91%] overflow-hidden rounded-[22px] p-2 shadow-2xl">
              <div className="flex h-9 items-center justify-between px-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-[#ff6b61]" />
                  <span className="size-2 rounded-full bg-[#f7bf4f]" />
                  <span className="size-2 rounded-full bg-[#62c854]" />
                </div>
                <span className="eyebrow text-[0.52rem] text-white/35">
                  HTransferPS5 / Library
                </span>
                <span className="size-4" />
              </div>
              <Image
                src="/projects/htransfer-home.png"
                alt=""
                width={1440}
                height={900}
                priority
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="w-full rounded-[14px]"
              />
            </div>

            <div className="glass float-delayed absolute top-[5%] left-[-1%] w-[39%] -rotate-7 rounded-[18px] p-1.5">
              <Image
                src="/projects/sbtfix-panel.png"
                alt=""
                width={600}
                height={666}
                priority
                sizes="(max-width: 1024px) 38vw, 20vw"
                className="w-full rounded-[13px]"
              />
            </div>

            <div className="glass float-slow absolute right-[-1%] bottom-[2%] w-[34%] rotate-6 rounded-[20px] p-1.5">
              <Image
                src="/projects/macvibe-panel.png"
                alt=""
                width={904}
                height={1438}
                priority
                sizes="(max-width: 1024px) 32vw, 17vw"
                className="w-full rounded-[15px]"
              />
            </div>

            <div className="glass absolute bottom-[10%] left-[-2%] flex items-center gap-3 rounded-2xl py-3 pr-5 pl-3">
              <span className="grid size-9 place-items-center rounded-xl bg-acid text-[#12150e]">
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <span>
                <span className="block text-xs font-medium">SHA-256 verified</span>
                <span className="eyebrow mt-1 block text-[0.5rem] text-white/35">
                  Todo en tu equipo
                </span>
              </span>
            </div>

            <div className="glass absolute top-[10%] right-[-1%] flex items-center gap-2 rounded-full py-2 pr-4 pl-2">
              <span className="grid size-8 place-items-center rounded-full bg-violet/18 text-violet">
                <Sparkles className="size-4" />
              </span>
              <span className="eyebrow text-[0.55rem] text-white/65">
                Open source
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="section-shell hidden items-center justify-between border-t border-white/8 py-5 lg:flex">
        <span className="eyebrow text-white/28">Scroll para descubrir</span>
        <span className="eyebrow text-white/28">macOS · Windows · Linux</span>
        <span className="eyebrow text-white/28">Diseñado para ser útil</span>
      </div>
    </section>
  );
}