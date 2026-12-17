import { useDispatch, useSelector } from 'react-redux';
import { getByGenre, setSelectedGenre } from '../redux/MovieSlice';

export default function GenreFilter() {
  const dispatch = useDispatch();
  const { genres, selectedGenre } = useSelector((state) => state.movies);

  const handleSelect = (genreId) => {
    dispatch(setSelectedGenre(genreId));
    dispatch(getByGenre(genreId));
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => handleSelect(null)}
        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition ${
          selectedGenre === null
            ? 'bg-amber-500 text-zinc-950 border-amber-500'
            : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => handleSelect(genre.id)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition ${
            selectedGenre === genre.id
              ? 'bg-amber-500 text-zinc-950 border-amber-500'
              : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}