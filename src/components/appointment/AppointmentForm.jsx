import { useForm } from 'react-hook-form'
import { useState } from 'react'

const AppointmentForm = () => {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log('Appointment request:', data)
    setSubmitted(true)
    reset()
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">Full Name</label>
          <input
            {...register('fullName', { required: 'Full name is required' })}
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400"
            placeholder="Enter your full name"
          />
          {errors.fullName ? <p className="mt-2 text-sm text-rose-600">{errors.fullName.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
          <input
            {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })}
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400"
            placeholder="you@example.com"
          />
          {errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Phone Number</label>
          <input
            {...register('phone', { required: 'Phone number is required', minLength: { value: 7, message: 'Too short' } })}
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400"
            placeholder="(555) 555-5555"
          />
          {errors.phone ? <p className="mt-2 text-sm text-rose-600">{errors.phone.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Department</label>
          <select {...register('department', { required: 'Please select a department' })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400">
            <option value="">Select a department</option>
            <option>Cardiology</option>
            <option>Pediatrics</option>
            <option>Dermatology</option>
            <option>General Medicine</option>
          </select>
          {errors.department ? <p className="mt-2 text-sm text-rose-600">{errors.department.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Doctor</label>
          <select {...register('doctor', { required: 'Please select a doctor' })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400">
            <option value="">Select a doctor</option>
            <option>Dr. Maya Chen</option>
            <option>Dr. Daniel Brooks</option>
            <option>Dr. Sofia Alvarez</option>
          </select>
          {errors.doctor ? <p className="mt-2 text-sm text-rose-600">{errors.doctor.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Date</label>
          <input type="date" {...register('date', { required: 'Date is required' })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400" />
          {errors.date ? <p className="mt-2 text-sm text-rose-600">{errors.date.message}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Time</label>
          <input type="time" {...register('time', { required: 'Time is required' })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400" />
          {errors.time ? <p className="mt-2 text-sm text-rose-600">{errors.time.message}</p> : null}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">Message</label>
          <textarea
            {...register('message', { required: 'Please add a short message' })}
            rows="4"
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400"
            placeholder="Tell us about your concern"
          />
          {errors.message ? <p className="mt-2 text-sm text-rose-600">{errors.message.message}</p> : null}
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5">
            Confirm appointment
          </button>
          {submitted ? <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Your appointment request has been received. Our team will contact you shortly.</p> : null}
        </div>
      </form>
    </div>
  )
}

export default AppointmentForm
