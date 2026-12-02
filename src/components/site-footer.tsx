import { ArrowUp, ArrowUpRight, Heart } from "lucide-react";
import { Brand, GitHubIcon } from "./brand";
import { MagneticLink } from "./magnetic-link";
import { Reveal } from "./reveal";

export function SiteFooter() {
  return (
    <footer id="contacto" className="relative overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="absolute bottom-[-320px] left-1/2 -z-10 size-[700px] -translate-x-1/2 rounded-full bg-acid/12 blur-[150px]"
      />
      <div className="section-shell">
        <Reveal>
          <div className="border-b border-white/9 pb-20 text-center sm:pb-28">
            <div className="flex items-center justify-center gap-3">
              <span className="eyebrow text-acid">03</span>
              <span className="h-px w-10 bg-white/18" />
              <span className="eyebrow text-white/38">El código está ahí</span>
            </div>
            <h2 className="display-title mx-auto mt-9 text-[clamp(3.5rem,8vw,8.4rem)] font-medium">
              ¿Te resulta útil?
              <br />
              <span className="text-gradient">Pásate por GitHub.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-[560px] text-lg leading-8 text-white/45">
              Descarga una release, abre una issue o deja una estrella. Cada
              gesto ayuda a que estas herramientas lleguen más lejos.
            </p>
            <div className="mt-9 flex justify-center">
              <MagneticLink
                href="https://github.com/htsecurity"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-15 items-center gap-3 rounded-full bg-acid px-8 py-4 font-semibold text-[#11140d]"
              >
                <GitHubIcon className="size-5" />
                Explorar @htsecurity
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </MagneticLink>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-7 py-8 md:flex-row md:items-center md:justify-between">
          <Brand />
          <p className="flex items-center gap-2 text-sm text-white/32">
            Hecho con intención
            <Heart className="size-3.5 fill-acid/80 text-acid" />
            y código abierto
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/htsecurity"
              target="_blank"
              rel="noreferrer"
              className="link-line inline-flex min-h-11 items-center text-sm text-white/45 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="#inicio"
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-white/45 hover:text-white"
            >
              Volver arriba
              <span className="grid size-8 place-items-center rounded-full border border-white/12 transition-colors group-hover:border-acid/50 group-hover:text-acid">
                <ArrowUp className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}