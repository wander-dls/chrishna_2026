import Navigation from '@/app/(website)/components/Navigation/Navigation'
import Footer from '@/app/(website)/components/Footer/Footer'

function layout({ children }: { children: React.ReactNode}) {
  return (
    <>
      <Navigation />
      <div>{children}</div>
      <Footer />
    </>
  )
}
export default layout