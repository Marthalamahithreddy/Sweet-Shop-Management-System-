const express = require('express');
const cors = require('cors');
const db = require('./db');
const { hashPass, comparePass, generateToken } = require('./auth');
const app = express();
app.use(cors());
app.use(express.json());

// Middleware: Basic JWT check (protect sweets)
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (e) { res.status(403).json({ error: 'Invalid token' }); }
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashed = await hashPass(password);
    db.run('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashed], function(err) {
      if (err) return res.status(400).json({ error: 'User exists' });
      const token = generateToken({ id: this.lastID, role: 'user' });
      res.json({ token });
    });
  } catch (e) { res.status(500).json({ error: 'Server error' }); }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err || !user || !(await comparePass(password, user.password))) {
      return res.status(401).json({ error: 'Invalid creds' });
    }
    const token = generateToken(user);
    res.json({ token });
  });
});

// Sweets Routes (Protected)
app.post('/api/sweets', auth, (req, res) => {
  const { name, category, price, quantity } = req.body;
  db.run('INSERT INTO sweets (name, category, price, quantity) VALUES (?, ?, ?, ?)', 
    [name, category, price, quantity], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

app.get('/api/sweets', auth, (req, res) => {
  db.all('SELECT * FROM sweets', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.put('/api/sweets/:id', auth, (req, res) => {
  const { name, category, price, quantity } = req.body;
  db.run('UPDATE sweets SET name=?, category=?, price=?, quantity=? WHERE id=?', 
    [name, category, price, quantity, req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: 'Updated' });
  });
});

app.delete('/api/sweets/:id', auth, (req, res) => {
  db.run('DELETE FROM sweets WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: 'Deleted' });
  });
});

// Inventory
app.post('/api/sweets/:id/purchase', auth, (req, res) => {
  const qty = parseInt(req.query.quantity) || 1;
  db.get('SELECT quantity FROM sweets WHERE id=?', [req.params.id], (err, sweet) => {
    if (err || !sweet || sweet.quantity < qty) return res.status(400).json({ error: 'Out of stock' });
    db.run('UPDATE sweets SET quantity = quantity - ? WHERE id=?', [qty, req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: `Purchased ${qty}` });
    });
  });
});

app.post('/api/sweets/:id/restock', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' }); // Skip full admin for MVP
  const qty = parseInt(req.query.quantity) || 1;
  db.run('UPDATE sweets SET quantity = quantity + ? WHERE id=?', [qty, req.params.id], (err) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: `Restocked ${qty}` });
  });
});

app.listen(5000, () => console.log('Server on 5000'));