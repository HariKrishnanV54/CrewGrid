import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

const tmdbAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const fetchTrendingMovies = () => tmdbAPI.get('/trending/movie/week');
export const fetchGenres = () => tmdbAPI.get('/genre/movie/list');
export const fetchMoviesByGenre = (genreId) =>
  tmdbAPI.get('/discover/movie', { params: { with_genres: genreId, sort_by: 'popularity.desc' } });
export const searchMovies = (query) =>
  tmdbAPI.get('/search/movie', { params: { query } });
export const fetchMovieDetails = (id) =>
  tmdbAPI.get(`/movie/${id}`, { params: { append_to_response: 'videos,credits' } });

export default tmdbAPI;