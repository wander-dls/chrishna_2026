import { AdminSectionHeadingProps } from "@/types/dashboard"

export default function AdminSectionHeading({ 
    eyebrow, 
    title, 
    description,
   }: AdminSectionHeadingProps) {
  return (
    <header className="max-w-full space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">       
            {eyebrow}
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
            {title}
        </h1>
        <p className="text-sm text-muted-foreground">
            {description}
        </p>
    </header>
  )
}