import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-[linear-gradient(135deg,#fffdf9_0%,#ecfdf5_100%)] px-6 py-14 text-slate-700 sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-amber-400 text-lg font-semibold text-white">
              MP
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">MediCare Plus</p>
              <p className="text-sm text-slate-500">Modern healthcare, refined care</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
            We believe world-class medicine should feel calm, clear, and deeply personal. Our team brings together expert clinicians and thoughtful service for every visit.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link to="/about" className="transition hover:text-emerald-700">About Us</Link></li>
            <li><Link to="/services" className="transition hover:text-emerald-700">Services</Link></li>
            <li><Link to="/doctors" className="transition hover:text-emerald-700">Our Doctors</Link></li>
            <li><Link to="/appointment" className="transition hover:text-emerald-700">Book Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><FiMapPin /> 128 Harbor Avenue, Seattle</li>
            <li className="flex items-center gap-2"><FiPhone /> +1 (206) 555-0199</li>
            <li className="flex items-center gap-2"><FiMail /> hello@medicareplus.com</li>
            <li className="flex items-center gap-2"><FiClock /> Open 24/7 for emergencies</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
