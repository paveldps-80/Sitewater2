const Header = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/Static/Logo.jpg" alt="Логотип Sitewater" className="h-12 w-auto rounded-md object-contain" />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-accent">ТСО АРШИН</p>
            <p className="text-sm text-slate-600">Инженерные сети под ключ</p>
          </div>
        </div>
        <nav className="hidden gap-6 text-sm font-medium text-slate-700 md:flex">
          <a href="#services" className="transition hover:text-accent">Услуги</a>
          <a href="#steps" className="transition hover:text-accent">Этапы</a>
          <a href="#portfolio" className="transition hover:text-accent">Портфолио</a>
          <a href="#contacts" className="transition hover:text-accent">Контакты</a>
        </nav>
        <a href="#callback" className="rounded-full border border-accent/20 bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00438f]">
          Заказать звонок
        </a>
      </div>
    </header>
  );
};

export default Header;
