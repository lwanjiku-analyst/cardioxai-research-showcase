import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const focusAreas = [
  {
    title: 'Healthcare analytics',
    body: 'Applying machine learning and behavioral science to population health data, with an emphasis on interpretability.',
  },
  {
    title: 'Predictive modeling',
    body: 'Building, comparing, and evaluating classification models with metrics that fit the decision being made.',
  },
  {
    title: 'Data storytelling',
    body: 'Translating analysis into dashboards and narratives that non-technical stakeholders can act on.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow="About Me" title="Analytics with purpose and transparency." />
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              {"I'm a Business Analytics graduate from the University of Central Oklahoma. I enjoy working at the point where data, business questions, and real-world impact meet."}
            </p>
            <p>
              My work spans explainable machine learning for public health, healthcare operations analytics, and
              quantitative financial analysis. Across each, I aim to build models that are not only accurate on paper
              but understandable and responsible in practice.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {focusAreas.map((area) => (
              <li key={area.title} className="rounded-xl border bg-secondary p-5">
                <h3 className="font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
