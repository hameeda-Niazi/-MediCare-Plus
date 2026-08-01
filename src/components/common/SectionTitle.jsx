const SectionTitle = ({ eyebrow, title, description, centered = false }) => {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-[2rem] font-semibold tracking-[-0.03em] text-slate-900 sm:text-[2.4rem]">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p> : null}
    </div>
  )
}

export default SectionTitle
