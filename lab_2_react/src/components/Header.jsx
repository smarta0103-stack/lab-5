import ThemeToggle from './ThemeToggle';

function Header({ theme, onToggle }) {
  return (
    <header className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold">Сенишин Марта</h1>
        <ThemeToggle theme={theme} onToggle={onToggle} />
      </div>
      <p><strong>Позиція:</strong> Trainee / Junior Software Engineer</p>
      <p>
        Email: <a href="mailto:marta.senyshyn@example.com">marta.senyshyn@example.com</a>
      </p>
      <p>
        GitHub: <a href="https://github.com/smarta0103-stack" target="_blank" rel="noreferrer">github.com/smarta0103-stack</a>
      </p>
    </header>
  );
}

export default Header;