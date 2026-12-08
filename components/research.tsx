import { CalendarDays, MapPin, Presentation, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const team = ['Lilian Wanjiku', 'Chiew Ping Tan', 'Celine Babu', 'Ho-Chang Chae']

const frameworks = [
  { code: 'HBM', name: 'Health Belief Model', focus: 'Preventive care and perceived susceptibility' },
  { code: 'TPB', name: 'Theory of Planned Behavior', focus: 'Smoking, alcohol, activity, and sleep' },
  { code: 'SEM', name: 'Social Ecological Model', focus: 'Chronic conditions and structural factors' },
  { code: 'ALT', name: 'Allostatic Load Theory', focus: 'Cumulative stress and mental health burden' },
]

const findings = [
  {
    value: '0.8391',
    label: 'Validation AUC',
    detail: 'Logistic Regression on all four frameworks combined, the best of five models compared',
  },
  {
    value: '81.53%',
    label: 'Recall',
    detail: 'At a KS-derived cutoff of 0.05, up from 4.5% at the default 0.50 cutoff',
  },
  {
    value: '79.95%',
    label: 'Cases in top 30%',
    detail: 'Event rate falls from 24.99% in the top decile to 0.20% in the bottom decile',
  },
]

const methods = [
  'CDC BRFSS 2022 data, 444,975 respondents, 5.64% event rate',
  'Five models in SAS Viya Model Studio, stratified 70/30 split',
  'Leakage audit: HadAngina excluded, WeightInKilograms dropped',
  'Fairness review across age and race/ethnicity groups',
]

export function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="grid-pattern absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="flex flex-col gap-6">
            <p className="text-sm font-semibold tracking-widest text-teal-soft uppercase">Research & Conference</p>
            <h2 id="research-heading" className="text-3xl font-semibold text-balance sm:text-4xl">
              Behavioral Theory-Guided Machine Learning for Classifying Previously Reported Heart Attack Status
            </h2>
            <p className="leading-relaxed text-pretty text-navy-foreground/75">
              Presented at the 2026 Decision Sciences Institute (DSI) Annual Conference in California. Prior BRFSS
              studies did not organize feature selection around behavioral theory, so this study built one pipeline
              per theoretical framework, then a combined pipeline, and evaluated them all with the same procedures.
              The goal is explainable, population-level risk stratification for public health planning.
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
            </div>
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-5">
          <h3 className="text-lg font-semibold">Four theoretical frameworks</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {frameworks.map((f) => (
              <li
                key={f.code}
                className="flex flex-col gap-2 rounded-xl border border-navy-foreground/10 bg-navy-foreground/[0.03] p-5 transition-colors hover:border-teal-soft/50"
              >
                <span className="font-mono text-sm font-semibold text-teal-soft">{f.code}</span>
                <span className="font-medium">{f.name}</span>
                <span className="text-sm leading-relaxed text-navy-foreground/65">{f.focus}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-navy-foreground/65">
            The Social Ecological Model was the strongest single framework (AUC 0.8241). Combining all four performed
            better on every metric.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="flex flex-col gap-5">
            <h3 className="text-lg font-semibold">Key findings</h3>
            <dl className="grid gap-px overflow-hidden rounded-xl border border-navy-foreground/10 bg-navy-foreground/10 sm:grid-cols-3">
              {findings.map((f) => (
                <div key={f.label} className="flex flex-col gap-2 bg-navy p-5">
                  <dt className="text-sm text-navy-foreground/70">{f.label}</dt>
                  <dd className="font-mono text-2xl font-semibold text-teal-soft">{f.value}</dd>
                  <dd className="text-xs leading-relaxed text-navy-foreground/60">{f.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm leading-relaxed text-navy-foreground/65">
              Prior stroke was the most important predictor, followed by self-rated general health. Chronic
              comorbidities from the Social Ecological Model account for most of the top-ranked variables.
            </p>
          </Reveal>
          <Reveal delay={150} className="flex flex-col gap-5">
            <h3 className="text-lg font-semibold">Method</h3>
            <ul className="flex flex-col gap-3">
              {methods.map((m) => (
                <li key={m} className="flex gap-3 text-sm leading-relaxed text-navy-foreground/80">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-soft" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-navy-foreground/55">
              The outcome is self-reported prior heart attack status from cross-sectional survey data. The framework
              supports population-level planning. It does not predict future events, establish causation, or serve
              as a clinical tool.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
