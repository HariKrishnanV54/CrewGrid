import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowLeft, FaStar, FaBookmark, FaRegBookmark, FaYoutube } from 'react-icons/fa';
import { getMovieDetails, toggleWatchlist } from '../redux/MovieSlice';
import { IMAGE_BASE } from '../services/tmdbAPI';

export default function MovieDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedMovie: movie, status, watchlist } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovieDetails(id));
  }, [dispatch, id]);

  if (status === 'loading' || !movie || movie.id !== Number(id)) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-zinc-400">
        Loading movie details...
      </div>
    );
  }

  const isSaved = watchlist.some((m) => m.id === movie.id);
  const trailer = movie.videos?.results?.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  );
  const cast = movie.credits?.cast?.slice(0, 6) || [];
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : 'N/A';

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition"
      >
        <FaArrowLeft /> Back to Browse
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
          <img
            src={
              movie.poster_path
                ? `${IMAGE_BASE}${movie.poster_path}`
                : 'https://via.placeholder.com/500x750/18181b/a1a1aa?text=No+Poster'
            }
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
              {movie.title}{' '}
              <span className="text-zinc-500 font-normal">
                ({movie.release_date?.slice(0, 4)})
              </span>
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                <FaStar /> {movie.vote_average?.toFixed(1)} / 10
              </span>
              <span>•</span>
              <span>{runtime}</span>
              <span>•</span>
              <span>{movie.genres?.map((g) => g.name).join(', ')}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Overview
            </h2>
            <p className="text-zinc-300 leading-relaxed">{movie.overview}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => dispatch(toggleWatchlist(movie))}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition"
            >
              {isSaved ? <FaBookmark /> : <FaRegBookmark />}
              {isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-medium px-5 py-2.5 rounded-lg text-sm transition"
              >
                <FaYoutube className="text-red-500 text-lg" /> Watch Trailer
              </a>
            )}
          </div>

          {cast.length > 0 && (
            <div className="pt-4 space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Top Cast
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {cast.map((person) => (
                  <div key={person.id} className="text-center space-y-1.5">
                    <img
                      src={
                        person.profile_path
                          ? `${IMAGE_BASE}${person.profile_path}`
                          : 'https://via.placeholder.com/150x150/18181b/a1a1aa?text=?'
                      }
                      alt={person.name}
                      className="w-16 h-16 mx-auto rounded-full object-cover border border-zinc-800"
                    />
                    <p className="text-xs font-medium text-zinc-200 truncate">{person.name}</p>
                    <p className="text-[11px] text-zinc-500 truncate">{person.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}