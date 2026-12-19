import { SectionHeadingProps } from "@/types/website"

function SectionHeading({ eyebrow, title, description, alignment }: SectionHeadingProps) {
  return (
    <div
        className={`max-w-2xl space-y-5 my-4 ${alignment}`}>
        <p className="flex items-center justify-center gap-4 text-xs font-medium tracking-[0.3me] text-muted-foreground">       
            {eyebrow}
        </p>
        <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
            {title}
        </h2>
        {
            description && <p className="leading-relaxed text-muted-foreground">{description}</p>
        }
    </div>
  )
}
export default SectionHeading