import { configureStore } from '@reduxjs/toolkit';
import movieReducer from './MovieSlice';

const MovieStore = configureStore({
  reducer: {
    movies: movieReducer,
  },
});

export default MovieStore;