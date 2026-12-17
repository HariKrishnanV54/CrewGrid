import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaFilm, FaTrash } from 'react-icons/fa';
import { clearWatchlist } from '../redux/MovieSlice';
import MovieCard from '../components/MovieCard';

export default function Watchlist() {
  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.movies.watchlist);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          My Watchlist{' '}
          <span className="text-zinc-500 text-lg font-normal">({watchlist.length})</span>
        </h1>
        {watchlist.length > 0 && (
          <button
            onClick={() => dispatch(clearWatchlist())}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-red-400 transition"
          >
            <FaTrash className="text-xs" /> Clear All
          </button>
        )}
      </div>

      {watchlist.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <FaFilm className="mx-auto text-5xl text-zinc-700" />
          <p className="text-zinc-400">Your watchlist is empty.</p>
          <Link
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {watchlist.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}