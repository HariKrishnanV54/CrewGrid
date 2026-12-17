import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaFilm, FaSearch, FaBookmark } from 'react-icons/fa';
import { getSearchResults, getTrending, setSearchQuery } from '../redux/MovieSlice';

export default function Header() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const watchlistCount = useSelector((state) => state.movies.watchlist.length);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    dispatch(setSearchQuery(trimmed));
    if (trimmed) {
      dispatch(getSearchResults(trimmed));
    } else {
      dispatch(getTrending());
    }
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => {
            setInput('');
            dispatch(setSearchQuery(''));
            dispatch(getTrending());
          }}
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-100"
        >
          <FaFilm className="text-amber-500" />
          <span>CineVault</span>
        </Link>

        <form onSubmit={handleSearch} className="order-3 md:order-2 w-full md:w-96 relative">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-sm" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search movies..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-10 pr-4 py-2 text-sm text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-amber-500 transition"
          />
        </form>

        <nav className="order-2 md:order-3 flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="text-zinc-300 hover:text-zinc-100 transition">
            Home
          </Link>
          <Link
            to="/watchlist"
            className="flex items-center gap-2 text-zinc-300 hover:text-amber-500 transition"
          >
            <FaBookmark className="text-amber-500" />
            <span>Watchlist</span>
            {watchlistCount > 0 && (
              <span className="bg-amber-500 text-zinc-950 text-xs font-bold px-2 py-0.5 rounded-full">
                {watchlistCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}