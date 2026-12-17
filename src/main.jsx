import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import MovieStore from './redux/MovieStore';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={MovieStore}>
      <App />
    </Provider>
  </StrictMode>
);