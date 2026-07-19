const services = [
  {
    title: 'Водоснабжение',
    description: 'Разводка холодной и горячей воды, коллекторы, узлы учета.',
    icon: '◧'
  },
  {
    title: 'Отопление',
    description: 'Трубопроводы, тепловые узлы, балансировка и пусконаладка.',
    icon: '⌁'
  },
  {
    title: 'Канализация',
    description: 'Наружные сети, ливневая и бытовая канализация.',
    icon: '⎔'
  },
  {
    title: 'Электрика',
    description: 'Прокладка кабельных трасс и подключение распределительных узлов.',
    icon: '⚡'
  }
];

const Services = () => {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Услуги</p>
          <h2 className="mt-2 text-3xl font-bold text-graphite">Комплексная протяжка инженерных сетей</h2>
        </div>
        <p className="max-w-2xl text-slate-600">
          Подберём схему трассировки, согласуем материалы и организуем работы под действующий проект.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <article key={service.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-panel">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold text-graphite">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
            <div className="mt-6 h-px w-full bg-slate-200" />
            <p className="mt-4 text-sm font-medium text-accent">Под ключ · с документацией</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
