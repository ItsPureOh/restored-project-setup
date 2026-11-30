import { Outlet } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

/** Fixed paper grain — one layer for the whole catalogue, extremely low opacity. */
function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] paper-grain opacity-[0.05]"
    />
  )
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-ink focus:bg-ivory focus:px-4 focus:py-2 focus:font-sans focus:text-[10px] focus:uppercase focus:tracking-[0.3em]"
      >
        Skip to exhibition
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <PaperGrain />
    </div>
  )
}
