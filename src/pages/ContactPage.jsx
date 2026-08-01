import PageHero from '../components/common/PageHero'
import AnimatedSection from '../components/common/AnimatedSection'
import { FiClock, FiMail, FiMapPin, FiPhoneCall, FiSend } from 'react-icons/fi'
import usePageTitle from '../hooks/usePageTitle'

const ContactPage = () => {
  usePageTitle('Contact')

  return (
    <div>
      <PageHero eyebrow="Contact Us" title="We’re here to help whenever you need us." subtitle="Reach out for appointments, general questions, or urgent care guidance." />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Visit or call us</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p className="flex items-start gap-3"><FiMapPin className="mt-1 text-emerald-700" /> 128 Harbor Avenue, Seattle, WA 98101</p>
              <p className="flex items-start gap-3"><FiPhoneCall className="mt-1 text-emerald-700" /> +1 (206) 555-0199</p>
              <p className="flex items-start gap-3"><FiMail className="mt-1 text-emerald-700" /> hello@medicareplus.com</p>
              <p className="flex items-start gap-3"><FiClock className="mt-1 text-emerald-700" /> Open daily from 7:00 AM to 10:00 PM</p>
            </div>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#fdfdf8] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Emergency Line</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">Call 911 for immediate emergencies</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Prefer a quick message?</h2>
            <p className="mt-3 text-slate-600">We’ll reply as soon as possible with guidance or booking support.</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-amber-100 text-emerald-700"><FiSend /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Email us directly</p>
                    <p className="text-sm text-slate-600">hello@medicareplus.com</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><FiPhoneCall /></div>
                  <div>
                    <p className="font-semibold text-slate-900">Call our care team</p>
                    <p className="text-sm text-slate-600">Mon–Sun • 7am–10pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default ContactPage
