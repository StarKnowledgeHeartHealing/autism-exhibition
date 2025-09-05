import { useParams, useNavigate } from 'react-router-dom';
import useContent from '../hooks/useContent';

export default function ImageDetail() {
  const { imageId } = useParams();
  const navigate = useNavigate();
  const { content, loading, error } = useContent();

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

  // 从所有内容中查找图片详情
  const findImageDetail = () => {
    // 搜索首页海报
    const homePosters = content?.home?.posters || [];
    const homeImage = homePosters.find((_, index) => `home-${index}` === imageId);
    if (homeImage) {
      return {
        ...homeImage,
        category: 'home',
        index: homePosters.findIndex(img => img === homeImage)
      };
    }

    // 搜索科普页面图片
    const scienceSections = content?.science?.sections || [];
    for (let sectionIndex = 0; sectionIndex < scienceSections.length; sectionIndex++) {
      const section = scienceSections[sectionIndex];
      const cards = section.cards || [];
      for (let cardIndex = 0; cardIndex < cards.length; cardIndex++) {
        const card = cards[cardIndex];
        if (`science-${sectionIndex}-${cardIndex}` === imageId) {
          return {
            ...card,
            category: 'science',
            sectionTitle: section.title,
            sectionIndex,
            cardIndex
          };
        }
      }
    }

    return null;
  };

  const imageDetail = findImageDetail();

  if (!imageDetail) {
    return (
      <div className="container py-10">
        <div className="text-center text-red-600">图片未找到</div>
        <button 
          onClick={() => navigate(-1)} 
          className="mt-4 px-4 py-2 bg-[#ffb085] text-white rounded-md hover:bg-[#ff8a65]"
        >
          返回
        </button>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mb-6">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-[#4b2e2b] hover:text-[#ff8a65] mb-4"
        >
          ← 返回
        </button>
        <h1 className="text-2xl font-semibold text-[#4b2e2b]">{imageDetail.title}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 左侧大图 */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <img 
              src={imageDetail.imageSrc} 
              alt={imageDetail.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* 图片信息 */}
          <div className="text-sm text-gray-600">
            <p>分类: {imageDetail.category === 'home' ? '首页海报' : '核心科普'}</p>
            {imageDetail.sectionTitle && <p>章节: {imageDetail.sectionTitle}</p>}
          </div>
        </div>

        {/* 右侧详细说明 */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#4b2e2b] mb-3">详细说明</h2>
            <p className="text-[#4b2e2b] leading-relaxed">{imageDetail.description}</p>
          </div>

          {/* 扩展内容区域 */}
          <div className="bg-[#fff6f2] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#4b2e2b] mb-3">更多信息</h3>
            <div className="space-y-3 text-[#4b2e2b]">
              <p>这张图片展示了自闭症主题展的重要内容，旨在帮助观众更好地理解相关概念。</p>
              <p>通过视觉化的方式，我们可以更直观地传达复杂的概念和情感。</p>
              <p>如果您有任何问题或想法，欢迎在互动问答区与我们分享。</p>
            </div>
          </div>

          {/* 相关链接 */}
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/science')}
              className="px-4 py-2 bg-[#ffb085] text-white rounded-md hover:bg-[#ff8a65]"
            >
              查看科普内容
            </button>
            <button 
              onClick={() => navigate('/qna')}
              className="px-4 py-2 border border-[#ffb085] text-[#ff8a65] rounded-md hover:bg-[#fff6f2]"
            >
              参与讨论
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
