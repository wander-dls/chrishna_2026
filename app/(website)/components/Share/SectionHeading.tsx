import { SectionHeadingProps } from "@/types/website"

function SectionHeading({ 
    eyebrow, 
    title, 
    description,
    secondDescription, 
    alignment, 
    className,
    eyebrowClassName,
    titleClassName,
    descriptionClassName,
    secondaryDescriptionClassName,
    linesClassName,
    quote }: SectionHeadingProps) {
  return (
    <div className={`max-w-full space-y-5 my-4 ${alignment} ${className ?? ""}`}>
        <p className={`flex gap-x-4 mb-5 text-xs tracking-[0.3em] text-accent items-center justify-center font-bold ${eyebrowClassName ?? ""}`}>       
            
            <span className={`h-px w-8 bg-accent ${linesClassName ?? ""}`}/>
                    {eyebrow}
            <span className={`h-px w-8 bg-accent ${linesClassName ?? ""}`}/>
            
        </p>
        <h1 className={`max-w-7xl font-serif text-6xl tracking-tight text-foreground md:text-8xl ${titleClassName ?? ""}`}>
            {title}
        </h1>
        {
            description && <p className={`mx-auto mt-8 max-w-2xl text-sm leading-8 text-accent md:text-base ${descriptionClassName ?? ""}`}>{description}</p> 
        }
        {
            secondDescription && <p className={`max-w-lg text-base leading-8 text-muted-foreground ${secondaryDescriptionClassName ?? ""}`}>{secondDescription}</p>
        }
        {/* Brand Statement */}
        <blockquote className="mt-10 my-2 border-l-2 border-accent pl-6">
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                {quote}
            </p>
        </blockquote>
    </div>
  )
}
export default SectionHeading