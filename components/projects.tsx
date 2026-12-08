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
  metrics?: { label: string; value: string; note: string }[]
  findings?: { caption: string; columns: string[]; rows: string[][] }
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
      {
        label: 'Survey responses',
        value: '444,975',
        note: 'U.S. adults in the CDC 2022 BRFSS health survey',
      },
      {
        label: 'Ranking accuracy (AUC)',
        value: '0.84',
        note: 'Ranks a person with a reported heart attack above one without about 84% of the time',
      },
      {
        label: 'Cases found (recall)',
        value: '8 in 10',
        note: 'Flagged 81.53% of people who had reported a heart attack',
      },
      {
        label: 'Highest-risk 10%',
        value: '4.4× rate',
        note: 'This group had 4.43 times the average rate of reported heart attacks',
      },
    ],
    details: [
      'Integrated four behavioral frameworks (Health Belief Model, Theory of Planned Behavior, Social Ecological Model, Allostatic Load Theory) to guide feature selection.',
      'Compared five algorithms in SAS Viya Model Studio; Logistic Regression was selected as champion for its performance and interpretability.',
      'The top 30% of the scored population contained 79.95% of respondents with previously reported heart attack history.',
      'Retrospective, cross-sectional research. It does not predict future heart attacks or replace clinical diagnosis.',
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
      {
        label: 'Hit rate (unseen data)',
        value: '50.5–51.8%',
        note: 'Correct slightly more often than chance, stable across all 4 test periods',
      },
      {
        label: 'Median annual return',
        value: '+0.07% to −0.10%',
        note: 'Slightly positive in 2015–2018, slightly negative through 2018–2020',
      },
      {
        label: 'Max drawdown',
        value: '−2.8% to −3.0%',
        note: 'Losses stayed small because only high-conviction signals were traded',
      },
      {
        label: 'Sharpe ratio',
        value: '−0.89 to −1.09',
        note: 'Returns did not compensate for risk versus a 2% risk-free rate',
      },
    ],
    findings: {
      caption: 'Median out-of-sample results across 490 S&P 500 stocks, by test window',
      columns: ['Holdout', 'Return', 'Sharpe', 'Max DD', 'Hit rate'],
      rows: [
        ['2015–2017', '+0.07%', '−0.888', '−2.8%', '50.7%'],
        ['2016–2018', '+0.06%', '−0.914', '−2.8%', '51.8%'],
        ['2017–2019', '−0.08%', '−1.017', '−3.0%', '50.5%'],
        ['2018–2020', '−0.10%', '−1.087', '−3.0%', '51.1%'],
      ],
    },
    details: [
      'Results weakened as markets got rougher: the later windows include the late-2018 correction and the early-2020 COVID shock, which are hard conditions for trend-following.',
      'The 3-month momentum factor voted on most days (BUY about 63%, SELL about 35%), while the other four factors each voted on fewer than 8% of days, so the score was mostly momentum-driven.',
      'Method: MACD, RSI, 52-week breakout, volume surge, and 3-month momentum each vote +1, −1, or 0. BUY at a combined +3 or higher, SELL at −3 or lower, long-only, 5-day holding period.',
      'Tested on four rolling windows (2-year estimation, 3-year holdout) with fixed parameters, no lookahead bias, and SPY as the benchmark.',
      'Limitation: using current S&P 500 members introduces survivorship bias, which likely overstates signal quality.',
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
        <div className="grid items-start gap-6 lg:grid-cols-2">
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
                          <div key={m.label} className="flex flex-col gap-1 rounded-lg bg-navy p-3 text-navy-foreground">
                            <dt className="text-xs text-navy-foreground/70">{m.label}</dt>
                            <dd className="flex flex-col gap-1">
                              <span className="font-heading text-lg font-semibold text-teal-soft">{m.value}</span>
                              <span className="text-xs leading-relaxed text-navy-foreground/80 text-pretty">
                                {m.note}
                              </span>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {project.findings && (
                      <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full text-left text-sm">
                          <caption className="border-b px-4 py-3 text-left text-xs font-semibold text-muted-foreground">
                            {project.findings.caption}
                          </caption>
                          <thead className="bg-secondary">
                            <tr>
                              {project.findings.columns.map((col) => (
                                <th key={col} scope="col" className="px-4 py-2 text-xs font-semibold whitespace-nowrap">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {project.findings.rows.map((row) => (
                              <tr key={row[0]} className="border-t">
                                {row.map((cell, ci) =>
                                  ci === 0 ? (
                                    <th key={ci} scope="row" className="px-4 py-2 font-medium whitespace-nowrap">
                                      {cell}
                                    </th>
                                  ) : (
                                    <td key={ci} className="px-4 py-2 font-mono text-xs whitespace-nowrap text-muted-foreground">
                                      {cell}
                                    </td>
                                  ),
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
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
