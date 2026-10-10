const jwt = require('jsonwebtoken');

// мидлвар для проверки аутентификации по JWT
// проверяет заголовок Authorization и валидность токена
module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Проверка наличия заголовка
  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing' });
  }

  // Проверка формата "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Invalid authorization format' });
  }

  const token = parts[1];

  try {
    // Декодируем токен
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // decoded должен содержать { id, role }
    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (err) {
    console.error('JWT verification error:', err);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
