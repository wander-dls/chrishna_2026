export const instant = false

import Navigation from '@/app/(website)/components/Navigation/Navigation'
import WebsiteFooter from '@/app/(website)/components/Footer/WebsiteFooter'

function layout({ children }: { children: React.ReactNode}) {
  return (
    <>
      <Navigation />
        {children}
      <WebsiteFooter />
    </>
  )
}
export default layout