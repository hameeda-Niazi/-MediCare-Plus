import HeroSection from '../components/home/HeroSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import ServiceCard from '../components/services/ServiceCard'
import DoctorCard from '../components/doctors/DoctorCard'
import { services, departments, doctors, stats, testimonials, blogPosts, faqItems } from '../data/siteData'
import { FiArrowRight, FiCheckCircle, FiChevronDown, FiMail, FiPhoneCall } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const HomePage = () => {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div>
      <HeroSection />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <SectionTitle
            eyebrow="Trusted by Thousands"
            title="A clinic experience designed to feel calm, modern, and reliable."
            description="Patients trust us for our expertise, consistency, and a high-touch care experience that feels genuinely personal."
            centered
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 p-6">
              <p className="text-3xl font-semibold text-slate-900">4.9/5</p>
              <p className="mt-2 text-sm text-slate-600">Average patient rating across our care network</p>
            </div>
            <div className="rounded-2xl bg-[#fdfdf8] p-6">
              <p className="text-3xl font-semibold text-slate-900">10k+</p>
              <p className="mt-2 text-sm text-slate-600">Appointments managed with care and precision</p>
            </div>
            <div className="rounded-2xl bg-[#fdfdf8] p-6">
              <p className="text-3xl font-semibold text-slate-900">98%</p>
              <p className="mt-2 text-sm text-slate-600">Patients returning for ongoing wellness support</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <WhyChooseUs />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <SectionTitle
          eyebrow="Medical Services"
          title="Comprehensive specialties for every chapter of care."
          description="Whether you need preventive guidance, urgent attention, or specialized treatment, our team is ready to support your path to better health."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm sm:p-10">
          <SectionTitle eyebrow="Departments" title="Care teams built for coordinated expertise." description="Our departments work together so your experience feels connected and effortless." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {departments.map((department) => (
              <div key={department.title} className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <h3 className="text-xl font-semibold">{department.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{department.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <SectionTitle eyebrow="Meet Our Doctors" title="Specialists committed to thoughtful, long-term care." description="Meet the clinicians behind our patient-first experience." />
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">Our Impact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Real outcomes, measurable trust.</h2>
              <p className="mt-4 max-w-2xl text-lg text-slate-600">From faster access to compassionate follow-up, our metrics reflect a clinic built around patient confidence.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold text-slate-900">{stat.value}{stat.suffix}</p>
                  <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Book Today</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Ready to plan your next visit?</h2>
              <p className="mt-4 max-w-xl text-lg text-slate-600">Schedule consultations, check availability, and connect with our team in minutes.</p>
            </div>
            <Link to="/appointment" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5">
              Schedule appointment <FiArrowRight />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <SectionTitle eyebrow="Patient Testimonials" title="The difference of care that feels genuinely personal." description="Hear from patients who value both clinical excellence and a calm, comfortable experience." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((review) => (
            <div key={review.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-lg leading-8 text-slate-700">“{review.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-slate-900">{review.name}</p>
                <p className="text-sm text-slate-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <SectionTitle eyebrow="Latest Blog" title="Helpful knowledge for healthier living." description="Guidance from our clinical team on prevention, wellness, and confident decision-making." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div key={post.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">{post.category}</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.description}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <SectionTitle eyebrow="FAQ" title="Answers to common questions." description="Everything you need to know before visiting our clinic." />
            <div className="mt-8 space-y-3">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={item.question} className="rounded-2xl border border-slate-200 bg-slate-50">
                    <button className="flex w-full items-center justify-between px-4 py-4 text-left" onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                      <span className="font-medium text-slate-900">{item.question}</span>
                      <FiChevronDown className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen ? <p className="px-4 pb-4 text-sm leading-7 text-slate-600">{item.answer}</p> : null}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#fafffb_0%,#fff7ec_100%)] p-8 text-slate-900 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">Stay in touch</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Join our newsletter for updates and wellness tips.</h2>
            <p className="mt-4 text-slate-600">Receive care insights, clinic news, and seasonal wellness reminders directly in your inbox.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3 shadow-sm">
                <FiMail />
                <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Email address" />
              </div>
              <button className="rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5">Subscribe</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2"><FiPhoneCall /> +1 (206) 555-0199</div>
              <div className="flex items-center gap-2"><FiCheckCircle /> 24/7 support available</div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default HomePage
