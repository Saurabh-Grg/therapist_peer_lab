import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from './database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    console.log('No token provided');
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.log('Token verification failed:', err.message);
      return res.sendStatus(403);
    }
    console.log('Authenticated user:', user);
    req.user = user;
    next();
  });
};

// Sign up
app.post('/auth/signup', async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    
    console.log('Signup attempt:', { email, fullName });
    
    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );
    
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const result = await pool.query(
      'INSERT INTO users (email, encrypted_password, full_name) VALUES ($1, $2, $3) RETURNING id, email, full_name',
      [email, hashedPassword, fullName]
    );
    
    const user = result.rows[0];
    console.log('User created:', user.id);
    
    // Create profile
    await pool.query(
      'INSERT INTO profiles (user_id, email, full_name) VALUES ($1, $2, $3)',
      [user.id, email, fullName]
    );
    
    // Default to 'user' role
    await pool.query(
      'INSERT INTO user_roles (user_id, role) VALUES ($1, $2)',
      [user.id, 'user']
    );
    
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    
    console.log('Signup successful for:', email);
    res.json({ user, token });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Sign in
app.post('/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Signin attempt:', email);
    
    const result = await pool.query(
      'SELECT id, email, encrypted_password, full_name FROM users WHERE email = $1',
      [email]
    );
    
    if (result.rows.length === 0) {
      console.log('User not found:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.encrypted_password);
    
    if (!validPassword) {
      console.log('Invalid password for:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    
    delete user.encrypted_password;
    console.log('Signin successful for:', email);
    res.json({ user, token });
  } catch (error) {
    console.error('Signin error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get current user
app.get('/auth/user', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, full_name FROM users WHERE id = $1',
      [req.user.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check admin role
app.get('/auth/is-admin', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT role FROM user_roles WHERE user_id = $1 AND role = $2',
      [req.user.id, 'admin']
    );
    
    res.json({ isAdmin: result.rows.length > 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user roles (for checking admin)
app.get('/user_roles', authenticateToken, async (req, res) => {
  try {
    console.log('Fetching user_roles for user:', req.user.id);
    const result = await pool.query(
      'SELECT id, user_id, role FROM user_roles WHERE user_id = $1',
      [req.user.id]
    );
    
    console.log('User roles found:', result.rows);
    res.json({ user_roles: result.rows });
  } catch (error) {
    console.error('Error fetching user_roles:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all appointments (admin only)
app.get('/appointments', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        a.*,
        p.full_name,
        p.email,
        p.phone,
        p.location,
        p.profession
      FROM appointments a
      LEFT JOIN profiles p ON a.user_id = p.user_id
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);
    
    res.json({ appointments: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create appointment
app.post('/appointments', authenticateToken, async (req, res) => {
  try {
    const { appointment_date, appointment_time, notes, payment_screenshot_url } = req.body;
    
    const result = await pool.query(
      `INSERT INTO appointments 
       (user_id, appointment_date, appointment_time, notes, payment_screenshot_url, status) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [req.user.id, appointment_date, appointment_time, notes, payment_screenshot_url, 'pending']
    );
    
    res.json({ appointment: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update appointment status (admin only)
app.patch('/appointments/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;
    
    const result = await pool.query(
      'UPDATE appointments SET status = $1, admin_notes = $2, updated_at = now() WHERE id = $3 RETURNING *',
      [status, admin_notes, id]
    );
    
    res.json({ appointment: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
