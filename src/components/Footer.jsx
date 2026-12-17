import { FaUsers } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
        <div className="flex items-center gap-2 text-zinc-300 font-medium">
          <FaUsers className="text-amber-500" />
          <span>TeamDirectory</span>
        </div>
        <p>© {new Date().getFullYear()} TeamDirectory • Powered by DummyJSON</p>
      </div>
    </footer>
  );
}