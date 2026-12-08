import { ArrowUpRight, Briefcase as Linkedin, CodeXml as Github } from 'lucide-react'
import { profile } from '@/lib/profile'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const channels = [
  { label: 'GitHub', description: 'Code, notebooks, and project repositories', icon: Github, href: profile.githubUrl },
  { label: 'LinkedIn', description: 'Professional background and experience', icon: Linkedin, href: profile.linkedinUrl },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's connect."
            description="I'm open to analytics roles and collaborations. The best way to reach me is through the profiles below."
          />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map((channel, i) => {
            const content = (
              <>
                <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-teal-soft transition-colors group-hover:bg-teal group-hover:text-primary-foreground">
                  <channel.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="font-heading text-lg font-semibold">{channel.label}</span>
                  <span className="text-sm text-muted-foreground">
                    {channel.href ? channel.description : 'Profile link coming soon'}
                  </span>
                </span>
                {channel.href && (
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
                    aria-hidden="true"
                  />
                )}
              </>
            )
            return (
              <li key={channel.label}>
                <Reveal delay={i * 100}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-lg"
                    >
                      {content}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 rounded-2xl border border-dashed bg-card p-6">
                      {content}
                    </div>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
