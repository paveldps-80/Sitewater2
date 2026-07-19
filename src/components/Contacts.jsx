import { useState } from 'react';

const messengerLinks = [
  {
    label: 'Telegram',
    icon: '✈️',
    href: 'https://t.me/AlekseiStroimaterial'
  },
  {
    label: 'WhatsApp',
    icon: '💬',
    href: 'https://wa.me/79162519531'
  },
  {
    label: 'MAX',
    icon: '📞',
    href: 'tel:+79162519531'
  }
];

const Contacts = () => {
  const [formData, setFormData] = useState({ name: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    const text = `📞 Запрос обратного звонка\nИмя: ${formData.name}`;

    if (!botToken || !chatId) {
      setStatusMessage('Форма готова. Для реальной отправки в Telegram добавьте VITE_TELEGRAM_BOT_TOKEN и VITE_TELEGRAM_CHAT_ID.');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(text)}`
      );

      if (!response.ok) {
        throw new Error('Telegram request failed');
      }

      setStatusMessage('Спасибо! Мы свяжемся с вами в ближайшее время.');
      setFormData({ name: '' });
    } catch (error) {
      setStatusMessage('Не удалось отправить заявку. Попробуйте позвонить напрямую.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacts" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Контакты</p>
          <h2 className="mt-2 text-3xl font-bold text-graphite">Свяжитесь с нами для расчёта проекта</h2>
          <p className="mt-5 max-w-xl text-slate-600">
            Оставьте заявку и мы подскажем варианты выполнения работ, сроки и ориентировочную стоимость.
          </p>

          <div className="mt-8 space-y-3 text-sm text-slate-700">
            {messengerLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 font-medium text-slate-700 transition hover:border-accent hover:text-accent"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <p className="mt-6 text-sm text-slate-500">Сайт не индексируется и не предназначен для публичной публикации.</p>
        </div>

        <form id="callback" onSubmit={handleSubmit} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
          <h3 className="text-xl font-semibold text-graphite">Заказать обратный звонок</h3>
          <p className="mt-2 text-sm text-slate-600">Оставьте имя — мы перезвоним вам в удобное время.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Имя</label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                className="w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-0 focus:border-accent"
                placeholder="Ваше имя"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#00438f] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Отправляю...' : 'Заказать обратный звонок'}
          </button>

          {statusMessage ? <p className="mt-4 text-sm text-slate-600">{statusMessage}</p> : null}
          <p className="mt-4 text-xs text-slate-500">После отправки заявка будет направлена в Telegram: @AlekseiStroimaterial.</p>
        </form>
      </div>
    </section>
  );
};

export default Contacts;
