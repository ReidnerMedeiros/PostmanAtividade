import express from "express";
import bodyParser from "body-parser";
import movieRoutes from "./routes/movieRoutes.js";
import loggerMiddleware from "./middlewares/loggerMiddleware.js";

const app = express();
const PORT = 3000;

// Middleware global
app.use(bodyParser.json());
app.use(loggerMiddleware);

// Rotas
app.use("/movies", movieRoutes);

// Middleware de tratamento de erro
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Algo deu errado!" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
