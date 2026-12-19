import PortfolioCategoryPage from "@/app/(website)/components/Portfolio/PortfolioCategoryPage"

import type { PortfolioCategoryPageProps } from "@/types/website"

export default function page({ params }: PortfolioCategoryPageProps) {
  return <PortfolioCategoryPage params={params} />
}