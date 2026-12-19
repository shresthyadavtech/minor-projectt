const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : authHeader;

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const secret = process.env.JWT_SECRET || 'supersecretjwtkey_minorpjt_2026';

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      console.log('JWT verification error:', err.message);
      return res.status(403).json({ message: 'Invalid or expired token', error: err.message });
    }
    req.user = decoded;
    next();
  });
};

module.exports = auth;
