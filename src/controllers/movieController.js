import * as movieService from "../services/movieService.js";

export function getAll(req, res) {
  res.json(movieService.getAllMovies());
}

export function getById(req, res) {
  const movie = movieService.getMovieById(Number(req.params.id));
  if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
  res.json(movie);
}

export function create(req, res) {
  const { title, director } = req.body;
  if (!title || !director) return res.status(400).json({ message: "Dados incompletos" });
  const movie = movieService.createMovie({ title, director });
  res.status(201).json(movie);
}

export function update(req, res) {
  const movie = movieService.updateMovie(Number(req.params.id), req.body);
  if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
  res.json(movie);
}

export function remove(req, res) {
  const movie = movieService.deleteMovie(Number(req.params.id));
  if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
  res.json({ message: "Filme removido", movie });
}
