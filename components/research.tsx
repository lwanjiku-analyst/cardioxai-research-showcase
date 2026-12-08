import { CalendarDays, MapPin, Presentation, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const team = ['Lilian Wanjiku', 'Chiew Ping Tan', 'Celine Babu', 'Ho-Chang Chae']

export function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="grid-pattern absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="flex flex-col gap-6">
          <p className="text-sm font-semibold tracking-widest text-teal-soft uppercase">Research & Conference</p>
          <h2 id="research-heading" className="text-3xl font-semibold text-balance sm:text-4xl">
            Behavioral Theory-Guided Machine Learning for Classifying Previously Reported Heart Attack Status
          </h2>
          <p className="leading-relaxed text-pretty text-navy-foreground/75">
            Presented at the 2026 Decision Sciences Institute (DSI) Annual Conference in California. The study
            combines behavioral science with explainable machine learning to explore how population-level analytics
            can inform public health planning, outreach prioritization, and resource allocation.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-navy-foreground/85">
            <li className="flex items-center gap-2">
              <Presentation className="size-4 text-teal-soft" aria-hidden="true" />
              DSI Annual Conference
            </li>
            <li className="flex items-center gap-2">
              <CalendarDays className="size-4 text-teal-soft" aria-hidden="true" />
              2026
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-teal-soft" aria-hidden="true" />
              California
            </li>
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <div className="flex flex-col gap-5 rounded-2xl border border-navy-foreground/10 bg-navy-foreground/[0.04] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Users className="size-4 text-teal-soft" aria-hidden="true" />
              Research team · University of Central Oklahoma
            </div>
            <ul className="flex flex-col divide-y divide-navy-foreground/10">
              {team.map((member) => (
                <li key={member} className="py-3 text-navy-foreground/90">
                  {member}
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-navy-foreground/60">
              Data: CDC Behavioral Risk Factor Surveillance System (BRFSS) 2022. Findings reflect model associations
              in retrospective survey data and do not establish causation.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
