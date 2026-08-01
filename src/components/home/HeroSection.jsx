import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle, FiShield, FiHeart } from 'react-icons/fi'
import { trustBadges } from '../../data/siteData'

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fdfdf7_0%,#f5fff9_48%,#fff8ef_100%)] px-6 py-20 text-slate-900 sm:px-8 lg:px-16 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.18),_transparent_38%)]" />
      <div className="absolute right-[-8%] top-[-12%] h-72 w-72 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur">
            <FiShield size={16} /> Trusted by thousands of patients
          </div>
          <h1 className="mt-6 max-w-2xl text-[2.5rem] font-semibold tracking-[-0.04em] text-slate-900 sm:text-[3.2rem] lg:text-[4rem]">
            Premium healthcare with compassion at every step.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            From preventive care to advanced treatment, our expert team brings calm guidance and exceptional outcomes together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/appointment" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-5 py-3 font-medium text-white shadow-[0_12px_40px_rgba(52,211,153,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_48px_rgba(251,146,60,0.24)]">
              Book an appointment <FiArrowRight />
            </Link>
            <Link to="/about" className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700">
              Learn about us
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
            {trustBadges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
                <FiCheckCircle className="text-emerald-600" /> {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-6 text-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-amber-400 text-white shadow-sm">
                <FiHeart size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">Care that feels personal</p>
                <h2 className="text-xl font-semibold">Your comfort is our priority</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                <p className="text-3xl font-semibold text-slate-900">24/7</p>
                <p className="mt-1 text-sm text-slate-600">Emergency support</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-emerald-50 p-4 shadow-sm">
                <p className="text-3xl font-semibold text-slate-900">98%</p>
                <p className="mt-1 text-sm text-slate-600">Patient satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
