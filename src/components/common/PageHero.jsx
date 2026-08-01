const PageHero = ({ title, subtitle, eyebrow }) => {
  return (
    <section className="bg-[linear-gradient(135deg,#fefaf2_0%,#f5fff8_50%,#fff6ed_100%)] px-6 py-20 text-slate-900 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        {eyebrow ? (
          <span className="w-fit rounded-full border border-emerald-200 bg-white/95 px-4 py-1 text-sm font-medium text-emerald-700 shadow-sm">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="max-w-3xl text-[2.4rem] font-semibold tracking-[-0.03em] sm:text-[3.4rem]">
          {title}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">{subtitle}</p>
      </div>
    </section>
  )
}

export default PageHero
