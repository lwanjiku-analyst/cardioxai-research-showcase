'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

type Project = {
  id: string
  title: string
  tagline: string
  summary: string
  tools: string[]
  details: string[]
  metrics?: { label: string; value: string }[]
}

const projects: Project[] = [
  {
    id: 'cardioxai',
    title: 'CardioXAI',
    tagline: 'Explainable AI for cardiovascular analytics',
    summary:
      'Behavioral theory-guided machine learning to classify previously reported heart attack status using the CDC 2022 BRFSS survey.',
    tools: ['SAS Viya', 'Machine Learning', 'Explainable AI'],
    metrics: [
      { label: 'Records analyzed', value: '444,975' },
      { label: 'Champion AUC', value: '0.8391' },
      { label: 'Recall', value: '81.53%' },
      { label: 'Top-decile lift', value: '4.43×' },
    ],
    details: [
      'Integrated four behavioral frameworks (Health Belief Model, Theory of Planned Behavior, Social Ecological Model, Allostatic Load Theory) to guide feature selection.',
      'Compared five algorithms in SAS Viya Model Studio; Logistic Regression was selected as champion for its performance and interpretability.',
      'The top 30% of the scored population contained 79.95% of respondents with previously reported heart attack history.',
      'Retrospective, cross-sectional research. It does not predict future heart attacks or replace clinical diagnosis.',
    ],
  },
  {
    id: 'readmission',
    title: 'Hospital Readmission Analytics',
    tagline: 'Healthcare operations analysis',
    summary:
      'An analysis of hospital readmission patterns, exploring the patient and care characteristics associated with readmission.',
    tools: ['Python', 'SQL', 'Power BI'],
    details: [
      'Cleaned and structured patient encounter data for analysis.',
      'Explored factors associated with readmission and communicated findings visually.',
      'Focused on insights that could support care-coordination and operational planning.',
    ],
  },
  {
    id: 'trading',
    title: 'Quantitative Trading Analysis',
    tagline: 'Multi-factor model and out-of-sample testing',
    summary:
      'A long-only, five-factor technical trading model tested on daily price and volume data for S&P 500 constituents from 2013 to 2024.',
    tools: ['Financial Modeling', 'Backtesting', 'Risk Metrics'],
    metrics: [
      { label: 'Stocks modeled', value: '490' },
      { label: 'Technical factors', value: '5' },
      { label: 'Rolling windows', value: '4' },
      { label: 'Holdout hit rate', value: '50.5–51.8%' },
    ],
    details: [
      'Combined MACD, RSI, 52-week breakout, volume surge, and 3-month momentum votes into a composite score; BUY at +3 or higher, SELL at −3 or lower.',
      'Tested across four rolling windows (2-year estimation, 3-year holdout) with fixed parameters and no lookahead bias, benchmarked against SPY.',
      'Evaluated annualized return, Sharpe, Treynor, max drawdown, Ulcer index, and hit rate. Median returns were near zero (+0.07% to −0.10%) with drawdowns held to about −3%.',
      'Found the composite was largely momentum-driven, and documented limitations such as survivorship bias from using current S&P 500 constituents.',
    ],
  },
]

export function Projects() {
  const [openId, setOpenId] = useState<string | null>('cardioxai')

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Selected work."
            description="Select a project to see more about the approach and outcomes."
          />
        </Reveal>
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {projects.map((project, i) => {
            const isOpen = openId === project.id
            return (
              <Reveal key={project.id} delay={i * 100}>
                <article
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                    isOpen && 'border-teal shadow-xl',
                  )}
                >
                  <div className="h-1.5 bg-navy transition-colors duration-300 group-hover:bg-teal" aria-hidden="true" />
                  <div className="flex flex-col gap-4 p-6">
                    <p className="text-xs font-semibold tracking-widest text-teal uppercase">{project.tagline}</p>
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Tools used">
                      {project.tools.map((tool) => (
                        <li key={tool} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                          {tool}
                        </li>
                      ))}
                    </ul>
                    {project.metrics && (
                      <dl className="grid grid-cols-2 gap-3">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="rounded-lg bg-navy p-3 text-navy-foreground">
                            <dt className="text-xs text-navy-foreground/70">{m.label}</dt>
                            <dd className="font-heading text-lg font-semibold text-teal-soft">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${project.id}-details`}
                      onClick={() => setOpenId(isOpen ? null : project.id)}
                      className="mt-2 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-semibold transition-colors hover:border-teal hover:text-teal"
                    >
                      {isOpen ? 'Hide details' : 'View details'}
                      <ChevronDown
                        className={cn('size-4 transition-transform duration-300', isOpen && 'rotate-180')}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`${project.id}-details`}
                      className={cn(
                        'grid transition-all duration-500',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <ul className="flex flex-col gap-3 overflow-hidden">
                        {project.details.map((d) => (
                          <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
