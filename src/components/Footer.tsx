import { PERSONAL_INFO } from '../constants';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-[840px] flex-col items-start justify-between gap-3 px-5 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:px-8">
        <div>
          {PERSONAL_INFO.name} · {PERSONAL_INFO.eyebrow}
        </div>
        <div className="flex items-center gap-5">
          <span>© {YEAR}</span>
          <a href="#home" className="editorial-link text-fg">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
