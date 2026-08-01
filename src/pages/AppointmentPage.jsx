import PageHero from '../components/common/PageHero'
import AnimatedSection from '../components/common/AnimatedSection'
import AppointmentForm from '../components/appointment/AppointmentForm'
import usePageTitle from '../hooks/usePageTitle'

const AppointmentPage = () => {
  usePageTitle('Appointment')

  return (
    <div>
      <PageHero eyebrow="Book an Appointment" title="Reserve your visit in a few simple steps." subtitle="Choose your preferred department, doctor, date, and time to arrange a consultation with our team." />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#f1f8f3_0%,#fff4e8_100%)] p-8 text-slate-900 shadow-sm">
            <h2 className="text-2xl font-semibold">Need help choosing?</h2>
            <p className="mt-4 text-sm leading-8 text-slate-600">Our care coordinators can help you select the right specialist and schedule a time that works for you.</p>
            <div className="mt-8 space-y-3 text-sm text-slate-700">
              <p>• Same-day appointment options</p>
              <p>• Fast confirmation and reminders</p>
              <p>• Support for urgent requests</p>
            </div>
          </div>
          <AppointmentForm />
        </div>
      </AnimatedSection>
    </div>
  )
}

export default AppointmentPage
