// Search movies by name, category, or more
export function searchMovies(movies, query, category) {
  if (!query && !category) return movies;
  const lowerQuery = query ? query.toLowerCase() : '';
  return movies.filter(movie => {
    const matchesName = query ? (movie.title?.toLowerCase().includes(lowerQuery) || movie.name?.toLowerCase().includes(lowerQuery)) : true;
    const matchesCategory = category ? (movie.category === category) : true;
    return matchesName && matchesCategory;
  });
}
