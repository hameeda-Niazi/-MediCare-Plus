import { useMemo, useState } from 'react'
import PageHero from '../components/common/PageHero'
import SectionTitle from '../components/common/SectionTitle'
import AnimatedSection from '../components/common/AnimatedSection'
import DoctorCard from '../components/doctors/DoctorCard'
import { doctors } from '../data/siteData'
import usePageTitle from '../hooks/usePageTitle'

const DoctorsPage = () => {
  usePageTitle('Doctors')
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch = `${doctor.name} ${doctor.specialization}`.toLowerCase().includes(search.toLowerCase())
      const matchesDepartment = department === 'All' || doctor.specialization.includes(department)
      return matchesSearch && matchesDepartment
    })
  }, [search, department])

  return (
    <div>
      <PageHero eyebrow="Meet Our Specialists" title="Board-certified doctors committed to excellent outcomes." subtitle="Browse experienced clinicians across every department and find the right expert for your care journey." />

      <AnimatedSection className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <SectionTitle eyebrow="Doctor Directory" title="Find the right clinician for your needs." description="Use search and department filters to quickly discover the specialist that fits your care goals." />
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400 lg:max-w-sm" placeholder="Search by name or specialty" />
            <select value={department} onChange={(event) => setDepartment(event.target.value)} className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-400">
              <option value="All">All departments</option>
              <option value="Medicine">Medicine</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Pediatrics">Pediatrics</option>
            </select>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default DoctorsPage
