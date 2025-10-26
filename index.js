const express = require('express');
const app = express();

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'] || '';
  const prefix = 'Bearer ';
  if (!authHeader.startsWith(prefix)) {
    return res.status(401).json({ error: 'Unauthorized: missing Bearer token' });
  }
  const token = authHeader.slice(prefix.length).trim();
  if (token !== 'mysecrettoken') {
    return res.status(401).json({ error: 'Unauthorized: invalid token' });
  }
  next();
}

app.get('/public', (req, res) => {
  res.json({ message: 'Public endpoint: accessible by anyone.' });
});

app.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: 'Protected endpoint: access granted.' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});