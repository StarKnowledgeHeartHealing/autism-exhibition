import useContent from '../hooks/useContent';
import PosterCard from '../components/PosterCard.jsx';

export default function CoreScience() {
  const { content, loading, error } = useContent();
  const sections = content?.science?.sections || [];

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
      <h1 className="text-2xl font-semibold">核心科普</h1>
      {sections.map((sec, i) => (
        <section key={i}>
          <h2 className="text-xl font-semibold mb-4">{sec.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(sec.cards || []).map((c, j) => (
              <PosterCard 
                key={j} 
                title={c.title} 
                description={c.description} 
                imageSrc={c.imageSrc}
                imageId={`science-${i}-${j}`}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
