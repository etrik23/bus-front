import { getSession } from '@/helpers/session'
import SiteNavbar from './_components/SiteNavbar'
import Footer from './_components/Footer'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const session = getSession()
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNavbar session={session ? { email: session.email, roles: session.roles } : null} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
