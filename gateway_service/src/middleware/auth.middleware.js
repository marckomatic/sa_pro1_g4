

// src/middleware/auth.middleware.js
import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Formato "Bearer TOKEN"

  if (token == null) {
    return res.sendStatus(401); // No hay token
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403); // Token inválido o expirado
    }
    // Opcional: Adjuntamos el payload del token a la petición
    // para que el microservicio final pueda usarlo si quiere.
    req.user = user;
    next(); // El token es válido, continuar
  });
};