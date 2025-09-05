import PosterCard from '../components/PosterCard.jsx';
import { Link } from 'react-router-dom';
import useContent from '../hooks/useContent';

export default function Home() {
  const { content } = useContent();
  const posters = content?.home?.posters || [
    { title: '什么是自闭症谱系？', description: '以图文形式科普核心概念。', imageSrc: '/autism-exhibition/images/poster1.jpg' },
    { title: '如何理解感官过载？', description: '视觉、听觉、触觉的差异与挑战。', imageSrc: '/autism-exhibition/images/poster2.jpg' },
    { title: '接纳与支持', description: '从家庭到社会的友好与支持。', imageSrc: '/autism-exhibition/images/poster3.jpg' },
  ];

  return (
    <div className="container py-10">
      <section className="mb-10">
        <h1 className="text-2xl font-semibold mb-3">欢迎来到自闭症主题展（线上版）</h1>
        <p className="text-slate-300">在这里，你可以在线体验展览的核心内容：沉浸式体验、核心科普、互动问答与创意祝福。</p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">精选海报</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posters.map((p, i) => (
            <PosterCard 
              key={i} 
              title={p.title} 
              description={p.description} 
              imageSrc={p.imageSrc}
              imageId={`home-${i}`}
            />
          ))}
        </div>
      </section>

    </div>
  );
}


