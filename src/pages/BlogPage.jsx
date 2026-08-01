import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import { blogPosts } from '../data/siteData'
import usePageTitle from '../hooks/usePageTitle'

const BlogPage = () => {
  usePageTitle('Blog')

  return (
    <div>
      <PageHero eyebrow="Wellness Blog" title="Helpful insights for healthier living." subtitle="Explore articles on prevention, healthy habits, new treatments, and life-changing patient stories." />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div key={post.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">{post.category}</p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.description}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-8 shadow-sm sm:p-10">
          <SectionTitle eyebrow="Stay Informed" title="New guidance, delivered with clarity." description="Follow our wellness updates for practical healthy-living advice and clinic news." centered />
        </div>
      </AnimatedSection>
    </div>
  )
}

export default BlogPage
