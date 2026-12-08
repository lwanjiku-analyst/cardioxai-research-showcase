export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="text-sm font-semibold tracking-widest text-teal uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
