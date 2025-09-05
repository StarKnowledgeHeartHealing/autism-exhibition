import useContent from '../hooks/useContent';
import QnAForm from '../components/QnAForm.jsx';

export default function InteractiveQnA() {
  const { content, loading, error } = useContent();
  const questions = content?.qna?.questions || [];

  if (loading) {
    return (
      <div className="container py-10">
        <div className="text-center text-[#4b2e2b]">加载中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-10">
        <div className="text-center text-red-600">加载失败: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="container py-10 space-y-8">
      <h1 className="text-2xl font-semibold">互动问答</h1>
      <ul className="list-disc pl-5 text-slate-300">
        {questions.map((q, i) => (
          <li key={i} className="mb-1">{q}</li>
        ))}
      </ul>
      <div className="rounded-lg border border-slate-700/60 p-6 bg-slate-800/40">
        <h2 className="text-xl font-semibold mb-3">写下你的想法</h2>
        <QnAForm onSubmit={(p) => console.log('QnA submit', p)} />
      </div>
    </div>
  );
}
