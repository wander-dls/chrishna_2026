export const instant = false

import PortfolioGalleryCard from "../../components/Portfolio/PortfolioGalleryCard"

import { notFound } from "next/navigation"

// data
import { PORTFOLIO_CATEGORIES_INFO } from "@/constants/portfolio/categories"

// types
import type { PortfolioCategoryPageProps } from "@/types/website"
import { getPublicGalleriesByCategory } from "@/lib/portfolio"



export default async function PortfolioCategoryPage ({ params }: PortfolioCategoryPageProps) {

  const { category } = await params

  if(!Object.hasOwn(PORTFOLIO_CATEGORIES_INFO, category)) notFound()

  const categoryInfo = PORTFOLIO_CATEGORIES_INFO[ category as keyof typeof PORTFOLIO_CATEGORIES_INFO ]

  const galleries = await getPublicGalleriesByCategory(category)

  return (
    <main className="min-h-screen bg-background px-6 py-24 md:px-12">
       <div className="mx-auto max-w-7xl text-center">
        <p className="mb-5 text-xs font-medium tracking-[0.3em] text-muted-foreground">EXPLORE OUR COLLECTION</p>
        <h1 className="font-serif text-4xl text-foreground md:text-6xl">{categoryInfo.title}</h1>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">{categoryInfo.description}</p>
        
        {
          galleries.length > 0 ? (
            <div className="mt-16 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
              {
                galleries.map(gallery => (
                  <PortfolioGalleryCard 
                      key={gallery.id}
                      title={gallery.title}
                      coverImage={gallery.coverImgUrl ?? "/images/placeholders/portfilio/weddings_1.jpeg"}
                      href={`/Portfolio/${category}/${gallery.slug}`}
                  />
                ))
              }
            </div>
          ) : (
            <p className="mt-16 text-sm text-muted-foreground">
              No galleries available in this collection yet.
            </p>
          ) 
        }
      </div>
    </main>
  )
}

