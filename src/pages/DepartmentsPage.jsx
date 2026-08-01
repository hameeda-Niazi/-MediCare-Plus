import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import { departments } from '../data/siteData'
import usePageTitle from '../hooks/usePageTitle'

const DepartmentsPage = () => {
  usePageTitle('Departments')

  return (
    <div>
      <PageHero eyebrow="Departments" title="Specialized departments with seamless coordination." subtitle="Every department works together to deliver connected, high-quality care for patients and families." />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {departments.map((department) => (
            <div key={department.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <SectionTitle title={department.title} description={department.description} />
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  )
}

export default DepartmentsPage
