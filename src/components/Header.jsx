import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaSearch, FaBookmark, FaTimes, FaPlus } from 'react-icons/fa';
import { setSearchQuery } from '../redux/UserSlice';
import AddMemberModal from './AddMemberModal';
import Header from './components/header' 

export default function Header() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { savedUsers, searchQuery } = useSelector((state) => state.users);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-zinc-100 hover:opacity-90 transition shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-zinc-100 text-zinc-950 flex items-center justify-center font-bold text-xs tracking-tight">
              CG
            </span>
            <span className="font-semibold tracking-tight text-base hidden sm:inline">
              CrewGrid
            </span>
          </Link>

          {/* Central Search (shown on directory page) */}
          {pathname === '/' && (
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search people, roles, or emails..."
                className="w-full bg-zinc-900/80 border border-zinc-800 rounded-full pl-9 pr-8 py-1.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => dispatch(setSearchQuery(''))}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 transition"
                >
                  <FaTimes className="text-xs" />
                </button>
              )}
            </div>
          )}

          {/* Nav Actions */}
          <nav className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition"
            >
              <FaPlus className="text-[10px]" />
              <span className="hidden sm:inline">Add</span>
            </button>

            <Link
              to="/"
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                pathname === '/'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Directory
            </Link>

            <Link
              to="/saved"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                pathname === '/saved'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-100 border border-zinc-800/80'
              }`}
            >
              <FaBookmark className="text-[10px]" />
              <span className="hidden sm:inline">Saved</span>
              {savedUsers.length > 0 && (
                <span className="ml-0.5 px-1.5 rounded-full text-[10px] font-semibold bg-zinc-700 text-zinc-100">
                  {savedUsers.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <AddMemberModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}