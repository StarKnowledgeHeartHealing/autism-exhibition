import { useState } from 'react';

export default function QnAForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const payload = { name, answer, createdAt: new Date().toISOString() };
    onSubmit?.(payload);
    localStorage.setItem('qna-last', JSON.stringify(payload));
    setSubmitted(true);
    setName('');
    setAnswer('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm mb-1">你的昵称</label>
        <input
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="可留空"
        />
      </div>
      <div>
        <label className="block text-sm mb-1">你的回答</label>
        <textarea
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 h-28 outline-none focus:ring-2 focus:ring-sky-500"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="写下你的想法..."
          required
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-sky-600 hover:bg-sky-500 px-4 py-2 text-sm"
      >
        提交
      </button>
      {submitted && <div className="text-xs text-green-400">已提交，本地已保存（刷新不丢失）。</div>}
    </form>
  );
}


