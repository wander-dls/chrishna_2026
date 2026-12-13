import Navigation from '@/app/(website)/components/Navigation/Navigation'
import Footer from '@/app/(website)/components/Footer/WebsiteFooter'

function layout({ children }: { children: React.ReactNode}) {
  return (
    <>
      <Navigation />
        {children}
      <Footer />
    </>
  )
}
export default layout