import { BarChart3, Code2, Database, FileSpreadsheet, LineChart, PieChart, Sigma } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const skills = [
  { name: 'Python', category: 'Programming', icon: Code2, use: 'Data wrangling, modeling, and automation' },
  { name: 'SQL', category: 'Data', icon: Database, use: 'Querying, joining, and shaping relational data' },
  { name: 'R', category: 'Statistics', icon: Sigma, use: 'Statistical analysis and visualization' },
  { name: 'Excel', category: 'Analysis', icon: FileSpreadsheet, use: 'Modeling, pivots, and quick analysis' },
  { name: 'Power BI', category: 'BI & Dashboards', icon: BarChart3, use: 'Interactive business dashboards' },
  { name: 'Tableau', category: 'BI & Dashboards', icon: PieChart, use: 'Visual analytics and storytelling' },
  { name: 'SAS Viya', category: 'Machine Learning', icon: LineChart, use: 'Model Studio pipelines and evaluation' },
]

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-secondary py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Skills"
            title="The toolkit behind the analysis."
          />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <li key={skill.name}>
              <Reveal delay={i * 60} className="h-full">
                <div className="group flex h-full flex-col gap-4 rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-navy text-teal-soft transition-colors group-hover:bg-teal group-hover:text-primary-foreground">
                      <skill.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">{skill.category}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{skill.use}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
