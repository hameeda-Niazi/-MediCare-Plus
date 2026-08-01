import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import { FiAward, FiHeart, FiShield, FiUsers } from 'react-icons/fi'

const pillars = [
  {
    icon: FiAward,
    title: 'Excellence in medicine',
    description: 'Our clinicians bring decades of experience and a commitment to evidence-based treatment.',
  },
  {
    icon: FiHeart,
    title: 'Compassionate care',
    description: 'We focus on clear communication, listening carefully, and supporting patients with empathy.',
  },
  {
    icon: FiShield,
    title: 'Safety and trust',
    description: 'Every clinical process is designed to protect patient wellbeing and create confidence.',
  },
  {
    icon: FiUsers,
    title: 'Community partnership',
    description: 'We work closely with families and care teams to create a truly collaborative healing experience.',
  },
]

const AboutPage = () => {
  return (
    <div>
      <PageHero
        eyebrow="About MediCare Plus"
        title="A modern clinic rooted in expertise and empathy."
        subtitle="We combine advanced medicine, thoughtful care, and a patient-first philosophy to create lasting wellness."
      />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <SectionTitle eyebrow="Our Story" title="Built for modern healthcare, shaped by human connection." description="Since opening our doors, MediCare Plus has centered every decision around clarity, comfort, and confident treatment." />
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our team brings together specialists, nurses, and support professionals who collaborate across departments to create a seamless patient journey.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-8 shadow-sm sm:p-10">
            <h3 className="text-2xl font-semibold text-slate-900">What patients value most</h3>
            <ul className="mt-6 space-y-4 text-slate-700">
              <li className="flex gap-3"><span className="mt-1 text-emerald-600">•</span> Personalized care plans tailored to individual goals and conditions.</li>
              <li className="flex gap-3"><span className="mt-1 text-emerald-600">•</span> Comfortable, technology-enabled experiences from check-in to follow-up.</li>
              <li className="flex gap-3"><span className="mt-1 text-emerald-600">•</span> A team that treats patients with respect, patience, and transparency.</li>
            </ul>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <SectionTitle eyebrow="Our Values" title="The principles that guide every interaction." centered />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="rounded-2xl border border-slate-200 bg-[#fdfdf8] p-6 transition hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(16,185,129,0.10)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 text-emerald-700">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{pillar.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default AboutPage
