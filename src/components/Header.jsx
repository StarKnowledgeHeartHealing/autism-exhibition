import { Link, NavLink } from 'react-router-dom';
import useContent from '../hooks/useContent';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Header() {
  const { content, loading } = useContent();
  const { lang, setLang } = useI18n();
  const nav = content?.site?.nav || [
    { path: '/', label: '首页' },
    { path: '/immersive', label: '沉浸式体验' },
    { path: '/science', label: '核心科普' },
    { path: '/qna', label: '互动问答' },
    { path: '/creative', label: '创意与祝福' },
    { path: '/online', label: '线上同步' },
  ];
  const title = content?.site?.title || '自闭症主题展｜线上展厅';

  return (
    <header className="border-b border-[#ffc1a8] bg-[#fff0ea]/80 backdrop-blur">
      <div className="container flex items-center justify-between py-4 gap-4">
        <Link to="/" className="font-semibold text-lg text-[#4b2e2b]">{title}</Link>
        <nav className="flex items-center gap-4 text-sm">
          {nav.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => isActive ? 'text-[#4b2e2b]' : 'text-[#b26b5e]'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="rounded-md border border-[#ffc1a8] bg-[#fff6f2] px-2 py-1 text-sm text-[#4b2e2b] focus:ring-2 focus:ring-[#ffb085]"
          >
            <option value="zh">中文</option>
            <option value="en">EN</option>
          </select>
        </div>
      </div>
    </header>
  );
}


