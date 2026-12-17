import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchTrendingMovies,
  fetchGenres,
  fetchMoviesByGenre,
  searchMovies,
  fetchMovieDetails,
} from '../services/tmdbAPI';

const loadWatchlist = () => {
  try {
    const saved = sessionStorage.getItem('cinevault_watchlist');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const getTrending = createAsyncThunk('movies/getTrending', async () => {
  const res = await fetchTrendingMovies();
  return res.data.results;
});

export const getGenres = createAsyncThunk('movies/getGenres', async () => {
  const res = await fetchGenres();
  return res.data.genres;
});

export const getByGenre = createAsyncThunk('movies/getByGenre', async (genreId) => {
  if (!genreId) {
    const res = await fetchTrendingMovies();
    return res.data.results;
  }
  const res = await fetchMoviesByGenre(genreId);
  return res.data.results;
});

export const getSearchResults = createAsyncThunk('movies/search', async (query) => {
  const res = await searchMovies(query);
  return res.data.results;
});

export const getMovieDetails = createAsyncThunk('movies/details', async (id) => {
  const res = await fetchMovieDetails(id);
  return res.data;
});

const MovieSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [],
    genres: [],
    selectedGenre: null,
    selectedMovie: null,
    searchQuery: '',
    watchlist: loadWatchlist(),
    status: 'idle',
    error: null,
  },
  reducers: {
    setSelectedGenre: (state, action) => {
      state.selectedGenre = action.payload;
      state.searchQuery = '';
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      if (action.payload) state.selectedGenre = null;
    },
    toggleWatchlist: (state, action) => {
      const exists = state.watchlist.find((m) => m.id === action.payload.id);
      if (exists) {
        state.watchlist = state.watchlist.filter((m) => m.id !== action.payload.id);
      } else {
        state.watchlist.push(action.payload);
      }
      sessionStorage.setItem('cinevault_watchlist', JSON.stringify(state.watchlist));
    },
    clearWatchlist: (state) => {
      state.watchlist = [];
      sessionStorage.setItem('cinevault_watchlist', JSON.stringify([]));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTrending.pending, (state) => { state.status = 'loading'; })
      .addCase(getTrending.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.movies = action.payload;
      })
      .addCase(getTrending.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(getGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
      })
      .addCase(getByGenre.pending, (state) => { state.status = 'loading'; })
      .addCase(getByGenre.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.movies = action.payload;
      })
      .addCase(getSearchResults.pending, (state) => { state.status = 'loading'; })
      .addCase(getSearchResults.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.movies = action.payload;
      })
      .addCase(getMovieDetails.pending, (state) => { state.status = 'loading'; })
      .addCase(getMovieDetails.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedMovie = action.payload;
      });
  },
});

export const { setSelectedGenre, setSearchQuery, toggleWatchlist, clearWatchlist } = MovieSlice.actions;
export default MovieSlice.reducer;