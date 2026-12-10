import { useEffect, useState } from 'react';

export default function Footer() {
  const [systemInfo, setSystemInfo] = useState(null);

  useEffect(() => {
    const info = {
      platform: navigator.platform,
      userAgent: navigator.userAgent,
      language: navigator.language,
    };
    localStorage.setItem('systemInfo', JSON.stringify(info));
    const saved = JSON.parse(localStorage.getItem('systemInfo'));
    setSystemInfo(saved);
  }, []);

  return (
    <footer className="rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-sm border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400">
      <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
        Системна інформація з localStorage:
      </p>
      {systemInfo && (
        <p>
          Платформа: <span className="font-medium">{systemInfo.platform}</span> | Мова:{' '}
          <span className="font-medium">{systemInfo.language}</span> | Браузер:{' '}
          <span>{systemInfo.userAgent}</span>
        </p>
      )}
      <p className="mt-3">&copy; 2026 Сенишин Марта. Всі права захищено.</p>
    </footer>
  );
}
