import { FiAward, FiClock, FiHeart, FiUsers } from 'react-icons/fi'
import SectionTitle from '../common/SectionTitle'

const highlights = [
  {
    icon: FiAward,
    title: 'Expert-led care',
    description: 'Board-certified specialists collaborate to deliver thoughtful, coordinated treatment plans.',
  },
  {
    icon: FiClock,
    title: 'Flexible scheduling',
    description: 'Access same-day appointments, digital booking, and responsive support when you need it.',
  },
  {
    icon: FiHeart,
    title: 'Compassion first',
    description: 'Every visit is designed to feel calm, clear, and reassuring from beginning to end.',
  },
  {
    icon: FiUsers,
    title: 'Patient-centered team',
    description: 'Our clinicians and staff build relationships rooted in trust, communication, and empathy.',
  },
]

const WhyChooseUs = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Care that balances innovation with warmth."
          description="We combine modern diagnostics, thoughtful communication, and premium hospitality to elevate every visit."
          centered
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-[#fdfdf8] p-6 transition hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(16,185,129,0.10)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 text-emerald-700">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
