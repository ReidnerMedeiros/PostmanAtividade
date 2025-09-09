export default function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token || token !== "12345") {
    return res.status(401).json({ message: "Não autorizado" });
  }
  next();
}
