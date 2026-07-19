const FirstScreen = () => {
  return (
    <section className="section-grid relative overflow-hidden border-b border-slate-200 bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-28">
        <div className="relative z-10">
          <div className="mb-6 flex items-center gap-4">
            <img src="/Static/Logo.jpg" alt="Логотип компании" className="h-16 w-auto rounded-lg border border-slate-200 bg-white p-2 shadow-sm" />
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              ТСО АРШИН — техническая строгость в каждом узле
            </div>
          </div>
          <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-[0.04em] text-graphite sm:text-5xl lg:text-6xl">
            Протяжка инженерных сетей под ключ
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Соблюдаем проект, сроки и СНиП. От трассировки и раскопок до ввода в эксплуатацию — работаем без лишних согласований и с полной документацией.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#callback" className="rounded-full bg-accent px-6 py-3 font-semibold text-white transition hover:bg-[#00438f]">
              Заказать обратный звонок
            </a>
            <a href="tel:+79162519531" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-accent hover:text-accent">
              +7 916 251 95 31
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 border-t border-slate-200 pt-6 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-graphite">12 лет</p>
              <p>опыта по объектам</p>
            </div>
            <div>
              <p className="font-semibold text-graphite">350+</p>
              <p>выполненных км</p>
            </div>
            <div>
              <p className="font-semibold text-graphite">24/7</p>
              <p>контроль работ</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-panel">
          <div className="absolute left-8 top-8 h-24 w-24 rounded-full border border-accent/40" />
          <div className="absolute bottom-8 right-8 h-16 w-16 rounded-full border border-white/20" />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">План трассы</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <svg viewBox="0 0 320 240" className="h-56 w-full">
                <path d="M40 190C80 140 90 110 140 100C186 90 214 62 250 60C278 58 300 74 300 110C300 138 284 164 250 168C220 171 196 148 170 148C142 148 126 176 92 184C76 188 58 196 40 190Z" fill="none" stroke="#0056B3" strokeWidth="3" className="trace-line" id="tracePath" />
                <circle cx="140" cy="100" r="6" fill="#ffffff" />
                <circle cx="250" cy="60" r="6" fill="#ffffff" />
                <circle cx="92" cy="184" r="6" fill="#ffffff" />
              </svg>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-slate-300">
              <div className="dimension-line rounded-full border border-white/10 bg-white/5 px-4 py-3">
                Прокладка по проектной документации
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
                Ввод в эксплуатацию с актами и схемами
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstScreen;
