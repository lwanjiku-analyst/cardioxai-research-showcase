import { ArrowDown } from 'lucide-react'
import { GainsCurve } from '@/components/gains-curve'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy text-navy-foreground"
      aria-labelledby="hero-heading"
    >
      <div className="grid-pattern absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 pt-28 pb-20 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6">
          <p className="animate-in fade-in slide-in-from-bottom-2 text-sm font-medium tracking-widest text-teal-soft uppercase duration-700">
            Business Analytics Graduate
          </p>
          <h1
            id="hero-heading"
            className="animate-in fade-in slide-in-from-bottom-3 text-4xl leading-tight font-semibold text-balance delay-100 duration-700 fill-mode-both sm:text-5xl lg:text-6xl"
          >
            Turning Data into <span className="text-teal-soft">Meaningful Decisions.</span>
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-3 max-w-xl text-lg leading-relaxed text-pretty text-navy-foreground/75 delay-200 duration-700 fill-mode-both">
            {"I'm Lilian Wanjiku. I combine statistical modeling, machine learning, and clear visual storytelling to help organizations understand their data and act on it with confidence."}
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-3 flex flex-wrap gap-3 delay-300 duration-700 fill-mode-both">
            <a
              href="#projects"
              className="rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-navy-foreground/25 px-5 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:border-teal-soft hover:text-teal-soft"
            >
              Get in Touch
            </a>
          </div>
        </div>
        <div className="animate-in fade-in zoom-in-95 delay-300 duration-1000 fill-mode-both">
          <GainsCurve />
        </div>
      </div>
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-navy-foreground/60 hover:text-teal-soft"
      >
        <span className="sr-only">Scroll to About section</span>
        <ArrowDown className="size-5 animate-bounce" />
      </a>
    </section>
  )
}
