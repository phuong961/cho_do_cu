const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const path = require('path');
const pool = require('./db');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5001; // Different port from the main app
const SECRET_KEY = 'admin_secret_key';

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());

// Bypass ngrok browser warning
app.use((req, res, next) => {
    res.setHeader('ngrok-skip-browser-warning', 'true');
    next();
});

// Serve static assets from the original project's backend folder
app.use('/assets', express.static('D:/Cho_do_cu/backend/assets'));


// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// --- Routes ---

// Login
app.post('/api/admin/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const result = await pool.query('SELECT * FROM admin_user WHERE username = $1 AND password = $2', [username, password]);
        if (result.rows.length > 0) {
            const user = result.rows[0];
            const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '24h' });
            res.json({ token, username: user.username });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (err) {
        console.error('API Error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// User Management
app.get('/api/admin/users', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT id, username, name, created_at FROM users ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Order Management
app.get('/api/admin/orders', authenticateToken, async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    try {
        const countResult = await pool.query('SELECT COUNT(*) FROM orders');
        const total = parseInt(countResult.rows[0].count);

        const result = await pool.query(
            'SELECT * FROM orders ORDER BY order_date DESC LIMIT $1 OFFSET $2',
            [limit, offset]
        );
        res.json({
            data: result.rows,
            total,
            page,
            limit
        });
    } catch (err) {
        console.error('API Error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

app.get('/api/admin/orders/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        const orderResult = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
        if (orderResult.rows.length === 0) return res.status(404).json({ message: 'Order not found' });

        const itemsResult = await pool.query('SELECT * FROM order_items WHERE order_id = $1', [id]);
        res.json({
            ...orderResult.rows[0],
            items: itemsResult.rows
        });
    } catch (err) {
        console.error('API Error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

app.patch('/api/admin/orders/:id/complete', authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('UPDATE orders SET status = \'completed\' WHERE id = $1', [id]);
        res.json({ message: 'Order marked as completed' });
    } catch (err) {
        console.error('API Error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Product Management
app.get('/api/admin/products', authenticateToken, async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    try {
        let query = 'SELECT * FROM products WHERE deleted_at IS NULL';
        let countQuery = 'SELECT COUNT(*) FROM products WHERE deleted_at IS NULL';
        let params = [limit, offset];
        let countParams = [];

        if (search) {
            query += ' AND name ILIKE $3';
            countQuery += ' AND name ILIKE $1';
            params.push(`%${search}%`);
            countParams.push(`%${search}%`);
        }

        query += ' ORDER BY created_at DESC, id ASC LIMIT $1 OFFSET $2';

        const countResult = await pool.query(countQuery, countParams);
        const total = parseInt(countResult.rows[0].count);

        const result = await pool.query(query, params);
        res.json({
            data: result.rows.map(row => ({
                ...row,
                images: row.images || []
            })),
            total,
            page,
            limit
        });
    } catch (err) {
        console.error('API Error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});


app.patch('/api/admin/products/:id/status', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'active' or 'inactive'
    try {
        await pool.query('UPDATE products SET status = $1 WHERE id = $2', [status, id]);
        res.json({ message: `Product status updated to ${status}` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

app.delete('/api/admin/products/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('UPDATE products SET deleted_at = CURRENT_TIMESTAMP WHERE id = $1', [id]);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Admin Backend running on port ${PORT}`);
});
