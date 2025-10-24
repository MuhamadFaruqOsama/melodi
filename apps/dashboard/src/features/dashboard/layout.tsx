import { Outlet } from '@tanstack/react-router'
import { Footer } from './components/admin/footer'
import { Navbar } from './components/admin/navbar'
import { SidebarDesktop } from './components/admin/sidebar'

export function Layout() {
  return (
    <>
      <SidebarDesktop />
      <div className="flex min-h-screen flex-col lg:pl-72">
        <Navbar />
        <main className="flex-1 flex flex-col pt-8 pb-8 px-4 sm:px-8">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}
