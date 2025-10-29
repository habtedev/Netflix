import React, { useState } from 'react';
import { searchUsers } from './searchAlgorithms';
import { getMovieSuggestions } from './SearchSuggestions';
import './SearchBar.css';

// Mock user data for demo
const mockUsers = [
  { name: 'Habtamu', email: 'habtamu@example.com' },
  { name: 'Sara', email: 'sara@demo.com' },
  { name: 'John Doe', email: 'john@demo.com' },
];

// Mock movie data for suggestions
const mockMovies = [
  { title: 'Love Actually', category: 'Romance' },
  { title: 'La La Land', category: 'Romance' },
  { title: 'Joker', category: 'Crime' },
  { title: 'Soul', category: 'Animation' },
  { title: 'Roma', category: 'Drama' },
  { title: 'Parasite', category: 'Thriller' },
  { title: 'Coco', category: 'Family' },
];

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const results = searchUsers(mockUsers, query);
  const movieSuggestions = getMovieSuggestions(mockMovies, query);

  return (
    <div className="searchbar-container">
      <input
        className="searchbar-input"
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {/* Movie suggestions dropdown */}
      {query && movieSuggestions.length > 0 && (
        <div className="searchbar-suggestions">
          <div className="searchbar-suggestion-title">Movie Suggestions:</div>
          {movieSuggestions.map((movie, idx) => (
            <div key={idx} className="searchbar-user">
              <span className="searchbar-name">{movie.title}</span>
              <span className="searchbar-email">{movie.category}</span>
            </div>
          ))}
        </div>
      )}
      <div className="searchbar-results">
        {query && results.length === 0 && (
          <div className="searchbar-notfound">No user found.</div>
        )}
        {results.map((user, idx) => (
          <div key={idx} className="searchbar-user">
            <span className="searchbar-name">{user.name}</span>
            <span className="searchbar-email">{user.email}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
