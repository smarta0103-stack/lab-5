function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="cursor-pointer rounded-xl border border-white/30 bg-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/30"
    >
      {theme === 'light' ? '🌙 Нічна тема' : '☀️ Денна тема'}
    </button>
  );
}

export default ThemeToggle;
