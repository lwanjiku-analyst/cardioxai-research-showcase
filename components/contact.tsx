import {
  ArrowUpRight,
  Briefcase as Linkedin,
  CodeXml as Github,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const channels = [
  {
    label: 'GitHub',
    description: 'Explore my analytics projects, code and repositories',
    icon: Github,
    href: 'https://github.com/lwanjiku-analyst',
  },
  {
    label: 'LinkedIn',
    description: 'Connect with me and explore my professional experience',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/lilian-wanjiku-msc-03965477',
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's connect."
            description="I'm open to analytics roles and collaborations. Explore my projects on GitHub or connect with me on LinkedIn."
          />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map((channel, i) => (
            <li key={channel.label}>
              <Reveal delay={i * 100}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-lg"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-teal-soft transition-colors group-hover:bg-teal group-hover:text-primary-foreground">
                    <channel.icon
                      className="size-5"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-heading text-lg font-semibold">
                      {channel.label}
                    </span>

                    <span className="text-sm text-muted-foreground">
                      {channel.description}
                    </span>
                  </span>

                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
                    aria-hidden="true"
                  />

                  <span className="sr-only">
                    (opens in a new tab)
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
