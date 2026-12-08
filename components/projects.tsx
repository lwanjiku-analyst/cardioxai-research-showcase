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
  metrics?: {
    label: string
    value: string
    description?: string
  }[]
}

const projects: Project[] = [
  {
    id: 'cardioxai',
    title: 'CardioXAI',
    tagline: 'Explainable AI for cardiovascular analytics',
    summary:
      'Behavioral theory-guided machine learning to identify patterns associated with previously reported heart attacks using nationwide CDC health survey data.',
    tools: ['SAS Viya', 'Machine Learning', 'Explainable AI'],
    metrics: [
      {
        label: 'Survey records analyzed',
        value: '444,975',
        description: 'CDC 2022 nationwide health survey',
      },
      {
        label: 'Model ranking ability',
        value: '84%',
        description:
          'Correctly ranks a historical case above a non-case about 84% of the time',
      },
      {
        label: 'Reported cases identified',
        value: '81.53%',
        description:
          'Identified approximately 8 in 10 historical heart attack cases in validation',
      },
      {
        label: 'Cases captured in top 30%',
        value: '79.95%',
        description:
          'Nearly 80% of reported cases concentrated in 30% of the scored validation population',
      },
    ],
    details: [
      'Analyzed 444,975 health survey records using data cleaning, feature engineering, statistical analysis and machine learning.',
      'Integrated four behavioral frameworks: Health Belief Model, Theory of Planned Behavior, Social Ecological Model and Allostatic Load Theory.',
      'Compared five machine learning algorithms in SAS Viya Model Studio and selected Logistic Regression for its performance and interpretability.',
      'The selected model achieved an AUC of 0.8391 and identified 81.53% of previously reported heart attack cases in the validation sample.',
      'The highest-scoring 10% of the validation population had 4.43 times the average rate of reported heart attack history.',
      'The findings demonstrate how population-level analytics can inform public health planning and outreach prioritization.',
      'Presented at the 2026 Decision Sciences Institute Annual Conference in California.',
      'Retrospective, cross-sectional research. The model does not predict future heart attacks or replace clinical diagnosis.',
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
    tagline: 'Financial modeling and strategy evaluation',
    summary:
      'Developed and evaluated a five-factor quantitative trading model using historical S&P 500 market data to assess strategy reliability, returns and financial risk.',
    tools: ['Python', 'Yahoo Finance', 'Financial Modeling', 'Backtesting'],
    metrics: [
      {
        label: 'Stocks analyzed',
        value: '490',
        description: 'S&P 500 companies',
      },
      {
        label: 'Historical data',
        value: '12 years',
        description: '2013–2024',
      },
      {
        label: 'Market indicators',
        value: '5',
        description: 'Price, volume and momentum signals',
      },
      {
        label: 'Testing periods',
        value: '4',
        description: 'Rolling out-of-sample validation',
      },
    ],
    details: [
      'Analyzed historical daily stock prices and trading volumes from Yahoo Finance across 490 S&P 500 constituents.',
      'Evaluated five technical indicators: MACD, RSI, 52-week breakout, volume surge and three-month momentum.',
      'Conducted four rolling validation windows, each with a two-year estimation period and a three-year holdout period.',
      'Evaluated seven performance measures, including annualized return, Sharpe ratio, Treynor ratio, maximum drawdown, Ulcer index, signal hit rate and trade count.',
      'Median signal hit rates ranged from 50.5% to 51.8%, showing limited directional forecasting ability.',
      'Median annualized returns ranged from -0.10% to +0.07%, while maximum drawdowns ranged from 2.8% to 3.0%.',
      'Negative Sharpe ratios across all four validation windows indicated insufficient returns relative to the risk taken.',
      'Identified momentum dominance, survivorship bias and transaction cost exclusions as important model limitations.',
      'Demonstrated the importance of rigorous backtesting, model validation and evidence-based financial analysis.',
    ],
  },
]

export function Projects() {
  const [openId, setOpenId] = useState<string | null>('cardioxai')

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured Projects"
            title="Selected work."
            description="Explore the analytical methods, findings and practical implications of each project."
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
                  <div
                    className="h-1.5 bg-navy transition-colors duration-300 group-hover:bg-teal"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-4 p-6">
                    <p className="text-xs font-semibold tracking-widest text-teal uppercase">
                      {project.tagline}
                    </p>

                    <h3 className="text-2xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <ul
                      className="flex flex-wrap gap-2"
                      aria-label="Tools used"
                    >
                      {project.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    {project.metrics && (
                      <dl className="grid grid-cols-2 gap-3">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="flex flex-col gap-2 rounded-xl bg-navy p-3 text-navy-foreground"
                          >
                            <dt className="text-xs font-medium leading-snug text-navy-foreground/75">
                              {m.label}
                            </dt>

                            <dd className="font-heading text-xl font-semibold text-teal-soft">
                              {m.value}
                            </dd>

                            {m.description && (
                              <dd className="text-xs leading-relaxed text-navy-foreground/80">
                                {m.description}
                              </dd>
                            )}
                          </div>
                        ))}
                      </dl>
                    )}

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${project.id}-details`}
                      onClick={() =>
                        setOpenId(isOpen ? null : project.id)
                      }
                      className="mt-2 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-semibold transition-colors hover:border-teal hover:text-teal"
                    >
                      {isOpen ? 'Hide details' : 'View details'}

                      <ChevronDown
                        className={cn(
                          'size-4 transition-transform duration-300',
                          isOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`${project.id}-details`}
                      className={cn(
                        'grid transition-all duration-500',
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <ul className="flex flex-col gap-3 overflow-hidden">
                        {project.details.map((d) => (
                          <li
                            key={d}
                            className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-teal"
                              aria-hidden="true"
                            />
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
