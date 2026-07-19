const advantages = [
  {
    title: 'Собственный парк техники',
    text: 'Быстро выезжаем на объект и не зависим от подрядчиков.',
    icon: '⬢'
  },
  {
    title: 'Работаем по проекту',
    text: 'Каждый этап проходит по утверждённым схемам и нормам.',
    icon: '▣'
  },
  {
    title: 'Соблюдаем СНиП/СП',
    text: 'Контроль документации и качества на всех стадиях.',
    icon: '◈'
  },
  {
    title: 'Прозрачная отчётность',
    text: 'Акты, фотофиксация и оперативная связь с заказчиком.',
    icon: '◌'
  }
];

const Advantages = () => {
  return (
    <section className="border-y border-slate-200 bg-white/70 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Преимущества</p>
          <h2 className="mt-2 text-3xl font-bold text-graphite">Почему заказчики выбирают нас</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {advantages.map((item) => (
            <div key={item.title} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-2xl text-accent">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-graphite">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;
