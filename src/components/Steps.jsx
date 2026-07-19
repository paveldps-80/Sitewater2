const steps = [
  { number: '01', title: 'Выезд и замеры', text: 'Осматриваем участок, собираем данные и уточняем ограничения.' },
  { number: '02', title: 'Проектная схема', text: 'Согласуем трассу, материалы и точки подключения.' },
  { number: '03', title: 'Монтаж и прокладка', text: 'Выполняем работы с контролем качества и соблюдением СНиП.' },
  { number: '04', title: 'Приёмка и передача', text: 'Фиксируем результаты, акты и исполнительную документацию.' }
];

const Steps = () => {
  return (
    <section id="steps" className="border-y border-slate-200 bg-slate-950/95 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Этапы работ</p>
          <h2 className="mt-2 text-3xl font-bold">Понятный процесс без скрытых стадий</h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-3xl font-black text-accent">{step.number}</span>
                {index < steps.length - 1 && <span className="hidden text-slate-500 lg:block">→</span>}
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
