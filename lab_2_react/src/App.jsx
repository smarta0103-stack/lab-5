import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/about';
import Skills from './components/skills';
import Experience from './components/experimence';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState(() => {
    const hour = new Date().getHours();
    return hour >= 7 && hour < 21 ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <main className="mx-auto flex max-w-4xl flex-col gap-6">
        <Header theme={theme} onToggle={toggleTheme} />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Reviews />
        <Footer />
      </main>
      <ContactForm />
    </div>
  );
}

export default App;
