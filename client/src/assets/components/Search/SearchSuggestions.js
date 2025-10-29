// Movie suggestions based on user input
export function getMovieSuggestions(movies, input) {
  if (!input) return [];
  const lowerInput = input.toLowerCase();
  // Example: Suggest by title or category starting with input
  return movies.filter(movie =>
    (movie.title && movie.title.toLowerCase().startsWith(lowerInput)) ||
    (movie.category && movie.category.toLowerCase().startsWith(lowerInput))
  );
}
