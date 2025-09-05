import { useNavigate } from 'react-router-dom';

export default function PosterCard({ title, description, imageSrc, imageId, onClick }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (imageId) {
      navigate(`/image/${imageId}`);
    }
  };

  return (
    <div 
      className="rounded-lg overflow-hidden border border-slate-700/60 bg-slate-800/40 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={handleClick}
    >
      {imageSrc && (
        <img src={imageSrc} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="font-semibold mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
        )}
        {imageId && (
          <p className="text-xs text-slate-400 mt-2">点击查看详情 →</p>
        )}
      </div>
    </div>
  );
}


