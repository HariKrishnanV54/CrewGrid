import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaStar, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { IMAGE_BASE } from '../services/tmdbAPI';
import { toggleWatchlist } from '../redux/MovieSlice';

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.movies.watchlist);
  const isSaved = watchlist.some((m) => m.id === movie.id);

  const poster = movie.poster_path
    ? `${IMAGE_BASE}${movie.poster_path}`
    : 'https://via.placeholder.com/500x750/18181b/a1a1aa?text=No+Poster';

  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';

  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden transition hover:border-zinc-700">
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
        <Link to={`/movie/${movie.id}`}>
          <img
            src={poster}
            alt={movie.title}
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        <button
          onClick={() => dispatch(toggleWatchlist(movie))}
          title={isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-zinc-950/75 backdrop-blur-sm text-amber-500 hover:bg-zinc-950 transition"
        >
          {isSaved ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>

      <Link to={`/movie/${movie.id}`} className="block p-3">
        <h3 className="text-sm font-semibold text-zinc-100 truncate">{movie.title}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-zinc-400">
          <span>{year}</span>
          <span className="flex items-center gap-1 text-amber-500 font-medium">
            <FaStar className="text-[11px]" />
            {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
          </span>
        </div>
      </Link>
    </div>
  );
}