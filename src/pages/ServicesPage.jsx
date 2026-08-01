import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import ServiceCard from '../components/services/ServiceCard'
import { services } from '../data/siteData'

const ServicesPage = () => {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive care for every stage of life."
        subtitle="From routine wellness to advanced treatment, our services are designed to support healthy living with confidence."
      />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <SectionTitle eyebrow="Care Specialties" title="Modern medicine, thoughtfully delivered." description="We offer a broad range of services to support prevention, diagnosis, treatment, and recovery in one connected experience." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-8 shadow-sm sm:p-10">
          <SectionTitle eyebrow="Seamless Care" title="One team, coordinated support, better outcomes." description="From your first appointment to recovery and follow-up, we help keep your care journey smooth and connected." centered />
        </div>
      </AnimatedSection>
    </div>
  )
}

export default ServicesPage
