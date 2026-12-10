import { useEffect, useState } from 'react';

export default function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/20/comments')
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
        💬 Відгуки попередніх роботодавців (Варіант 20)
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60"
          >
            <h3 className="font-bold text-indigo-600 dark:text-indigo-400">{comment.name}</h3>
            <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">{comment.email}</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
