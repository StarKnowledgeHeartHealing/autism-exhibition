export default function Footer() {
  return (
    <footer className="border-t border-amber-800/30 bg-[#1c1511]">
      <div className="container py-6 text-xs text-amber-200/80 flex items-center justify-between">
        <span>© {new Date().getFullYear()} Autism Exhibition</span>
        <span>React · Vite · Tailwind</span>
      </div>
    </footer>
  );
}


