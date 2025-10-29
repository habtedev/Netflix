import React, { useState } from 'react';
import { searchMovies } from './searchMovies';
import './SearchBar.css';

// Example mock movie data (replace with real data from API or props)
const mockMovies = [
  { title: 'Extraction', category: 'Action' },
  { title: 'Roma', category: 'Drama' },
  { title: 'Soul', category: 'Animation' },
  { title: 'Parasite', category: 'Thriller' },
  { title: 'Coco', category: 'Family' },
  { title: 'Joker', category: 'Crime' },
];

const categories = ['All', 'Action', 'Drama', 'Animation', 'Thriller', 'Family', 'Crime'];

const MovieSearchBar = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const results = searchMovies(
    mockMovies,
    query,
    category !== 'All' ? category : null
  );

  return (
    <div className="searchbar-container">
      <input
        className="searchbar-input"
        type="text"
        placeholder="Search movies by name..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <select
        className="searchbar-input"
        value={category}
        onChange={e => setCategory(e.target.value)}
        style={{ marginTop: '8px' }}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <div className="searchbar-results">
        {query && results.length === 0 && (
          <div className="searchbar-notfound">No movie found.</div>
        )}
        {results.map((movie, idx) => (
          <div key={idx} className="searchbar-user">
            <span className="searchbar-name">{movie.title}</span>
            <span className="searchbar-email">{movie.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSearchBar;
