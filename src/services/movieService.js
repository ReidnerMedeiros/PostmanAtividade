let movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan" },
  { id: 2, title: "Matrix", director: "The Wachowskis" }
];

export function getAllMovies() {
  return movies;
}

export function getMovieById(id) {
  return movies.find(movie => movie.id === id);
}

export function createMovie(data) {
  const newMovie = { id: Date.now(), ...data };
  movies.push(newMovie);
  return newMovie;
}

export function updateMovie(id, data) {
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) return null;
  movies[index] = { ...movies[index], ...data };
  return movies[index];
}

export function deleteMovie(id) {
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) return null;
  const deleted = movies.splice(index, 1);
  return deleted[0];
}
