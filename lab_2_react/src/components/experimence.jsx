function Experience() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">Досвід проектної діяльності</h2>
      <article>
        <h3 className="mt-3 font-semibold">Алгоритмічні обчислення та обробка даних</h3>
        <p><em>Навчальні проекти | 2025 – 2026</em></p>
        <ul className="list-disc pl-6">
          <li>Створення консольних додатків, аналіз частотності тексту та парсинг бінарних файлів на Python.</li>
          <li>Дослідження ефективності сортувальних алгоритмів та структур даних.</li>
        </ul>
      </article>
      <article>
        <h3 className="mt-3 font-semibold">Десктопний застосунок на C# Windows Forms</h3>
        <p><em>Курсовий проект | 2026</em></p>
        <ul className="list-disc pl-6">
          <li>Розробка графічного інтерфейсу та робота з WebBrowser-контролами.</li>
        </ul>
      </article>
    </section>
  );
}

export default Experience;