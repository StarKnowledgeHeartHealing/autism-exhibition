import useContent from '../hooks/useContent';

export default function OnlineShow() {
  const { content, loading, error } = useContent();
  const videos = content?.online?.videos || [];
  const embeds = content?.online?.embeds || [];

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
      <h1 className="text-2xl font-semibold">线上同步</h1>

      <section className="space-y-4">
        {videos.map((v, i) => (
          <div key={i} className="rounded-lg border border-slate-700/60 bg-slate-800/40 p-4">
            <h2 className="font-semibold mb-2">{v.title}</h2>
            <video controls preload="metadata" poster={v.poster} className="w-full rounded">
              <source src={v.src} type="video/mp4" />
            </video>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">相关链接</h2>
        <ul className="list-disc pl-5">
          {embeds.map((e, i) => (
            <li key={i}>
              <a href={e.url} target="_blank" rel="noreferrer" className="underline text-sky-300">{e.title}</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
