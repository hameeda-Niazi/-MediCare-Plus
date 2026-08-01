const ServiceCard = ({ service }) => {
  const Icon = service.icon

  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-[#fffefc] p-7 shadow-[0_16px_45px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(16,185,129,0.12)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 text-emerald-700">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-slate-900">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
    </div>
  )
}

export default ServiceCard
