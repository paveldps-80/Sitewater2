const projects = [
  {
    title: 'ТЦ «Новый квартал»',
    metrics: ['2,4 км', '14 дней', 'Торговый центр'],
    before: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'ЖК «Северный»',
    metrics: ['6,1 км', '28 дней', 'Жилой комплекс'],
    before: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Промышленный корпус',
    metrics: ['3,8 км', '19 дней', 'Производство'],
    before: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1517048676731-8b2c2f6d0a6d?auto=format&fit=crop&w=900&q=80'
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Портфолио</p>
          <h2 className="mt-2 text-3xl font-bold text-graphite">Кейсы с подтверждённым результатом</h2>
        </div>
        <p className="max-w-2xl text-slate-600">
          Здесь можно подставить реальные фото и объёмы работ по каждому объекту.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
            <div className="grid gap-2 border-b border-slate-200 p-4 md:grid-cols-2">
              <img src={project.before} alt={`${project.title} до`} className="h-40 w-full rounded-[1rem] object-cover" />
              <img src={project.after} alt={`${project.title} после`} className="h-40 w-full rounded-[1rem] object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-graphite">{project.title}</h3>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-center font-medium">
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
