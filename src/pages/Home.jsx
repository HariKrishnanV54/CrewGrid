import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaPlay, FaStar, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { getTrending, getGenres, toggleWatchlist } from '../redux/MovieSlice';
import { BACKDROP_BASE } from '../services/tmdbAPI';
import GenreFilter from '../components/GenreFilter';
import MovieCard from '../components/MovieCard';

export default function Home() {
  const dispatch = useDispatch();
  const { movies, searchQuery, status, watchlist } = useSelector((state) => state.movies);

  useEffect(() => {
    if (movies.length === 0) dispatch(getTrending());
    dispatch(getGenres());
  }, [dispatch, movies.length]);

  const heroMovie = !searchQuery && movies.length > 0 ? movies[0] : null;
  const isHeroSaved = heroMovie ? watchlist.some((m) => m.id === heroMovie.id) : false;

  return (
    <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {heroMovie && (
        <section className="relative rounded-2xl overflow-hidden border border-zinc-800 h-[340px] md:h-[420px]">
          <img
            src={`${BACKDROP_BASE}${heroMovie.backdrop_path}`}
            alt={heroMovie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/75 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 max-w-xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              Trending #1
            </span>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
              {heroMovie.title}
            </h1>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <span>{heroMovie.release_date?.slice(0, 4)}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-500 font-medium">
                <FaStar /> {heroMovie.vote_average?.toFixed(1)}
              </span>
            </div>
            <p className="text-sm text-zinc-400 line-clamp-2">{heroMovie.overview}</p>
            <div className="flex items-center gap-3 pt-2">
              <Link
                to={`/movie/${heroMovie.id}`}
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition"
              >
                <FaPlay className="text-xs" /> View Details
              </Link>
              <button
                onClick={() => dispatch(toggleWatchlist(heroMovie))}
                className="flex items-center gap-2 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 font-medium px-5 py-2.5 rounded-lg text-sm transition"
              >
                {isHeroSaved ? <FaBookmark className="text-amber-500" /> : <FaRegBookmark />}
                {isHeroSaved ? 'Saved' : 'Watchlist'}
              </button>
            </div>
          </div>
        </section>
      )}

      <GenreFilter />

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-zinc-100">
          {searchQuery ? `Search results for "${searchQuery}"` : 'Discover Movies'}
        </h2>

        {status === 'loading' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-zinc-900 rounded-xl animate-pulse border border-zinc-800" />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <p className="text-zinc-400 py-10 text-center">No movies found.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}