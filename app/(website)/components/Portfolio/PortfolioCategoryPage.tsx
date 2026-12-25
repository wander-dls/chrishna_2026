export const instant = false

import Link from "next/link"
import PortfolioGalleryCard from "../../components/Portfolio/PortfolioGalleryCard"
import SectionHeading from "../Share/SectionHeading"

import { notFound } from "next/navigation"

// data
import { PORTFOLIO_CATEGORIES_INFO } from "@/constants/portfolio/categories"
import { CATEGORY_EMPTY_STATE } from "@/constants/gallery"

// types
import type { PortfolioCategoryPageProps } from "@/types/website"
import { getPublicGalleriesByCategory } from "@/lib/portfolio"



export default async function PortfolioCategoryPage ({ params }: PortfolioCategoryPageProps) {

  const { category } = await params

  if(!Object.hasOwn(PORTFOLIO_CATEGORIES_INFO, category)) notFound()

  const categoryInfo = PORTFOLIO_CATEGORIES_INFO[ category as keyof typeof PORTFOLIO_CATEGORIES_INFO ]
  const state = CATEGORY_EMPTY_STATE

  const galleries = await getPublicGalleriesByCategory(category)

  return (
    <main className="min-h-screen bg-background px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div>
            <Link
                href="/Portfolio"
                className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-muted-foreground transition-colors hover:text-accent"
            >
                <span aria-hidden="true">← </span>
                BACK TO PORTFOLIO
            </Link>
        </div>
        <header className="mx-auto mb-20 max-w-6xl text-center">
            <SectionHeading
                eyebrow={categoryInfo.eyebrow}
                eyebrowClassName="mb-6 text-xs font-medium tracking-[0.3em] text-muted-foreground md:text-base"
                linesClassName="hidden"
                title={categoryInfo.title}
                description={categoryInfo.description}
            />
            {/* Gallery Collection */}
          {
            galleries.length > 0 ? (
              
              <div className="grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
                {
                  galleries.map(gallery => (
                      <PortfolioGalleryCard 
                          key={gallery.id}
                          title={gallery.title}
                          coverImage={gallery.coverImgUrl ?? "/images/placeholders/portfolio/galleryPlaceholder/gallery-placeholder.jpeg"}
                          href={`/Portfolio/${category}/${gallery.slug}`}
                      />
                  ))
                }
                
              </div>
            ) : (
            <div className="mt-20">
              <SectionHeading 
                eyebrow={state.eyebrow}
                title={state.title}
                titleClassName="text-6xl! md:text-8xl"
                description={state.description}
                secondDescription={state.secondDescription}
                secondaryDescriptionClassName="text-center! max-w-6xl!"
              />
            </div>
            ) 
          }
        </header>
      </div>
    </main>
  )
}
