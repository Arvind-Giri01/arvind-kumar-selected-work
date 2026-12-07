import { Hero } from '@/components/hero'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
      >
        Skip to selected work
      </a>
      <Hero />
      <main>
        <ProjectsSection />
      </main>
      <SiteFooter />
    </>
  )
}
