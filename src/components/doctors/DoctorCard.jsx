import { FiClock, FiStar } from 'react-icons/fi'

const DoctorCard = ({ doctor }) => {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-[#fffefc] shadow-[0_16px_45px_rgba(15,23,42,0.06)]">
      <img src={doctor.image} alt={doctor.name} className="h-56 w-full object-cover" />
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{doctor.name}</h3>
            <p className="mt-1 text-sm font-medium text-emerald-700">{doctor.specialization}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-medium text-amber-700">
            <FiStar size={14} /> {doctor.rating}
          </div>
        </div>

        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <p><span className="font-medium text-slate-900">Qualification:</span> {doctor.qualification}</p>
          <p><span className="font-medium text-slate-900">Experience:</span> {doctor.experience}</p>
          <p className="flex items-center gap-2"><FiClock /> {doctor.availability}</p>
        </div>

        <button className="mt-6 inline-flex rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5">
          Book Appointment
        </button>
      </div>
    </div>
  )
}

export default DoctorCard
