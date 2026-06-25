const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/products', async (req, res) => {
    try {
        let snapshotId = req.query.snapshot_id ? parseInt(req.query.snapshot_id, 10) : null;
        const cursor = req.query.cursor ? parseInt(req.query.cursor, 10) : null;
        const category = req.query.category || null;
        let limit = parseInt(req.query.limit, 10);
        if (isNaN(limit)) limit = 20;
        limit = Math.max(1, Math.min(100, limit));

        if (snapshotId === null) {
            const snap = await pool.query('SELECT COALESCE(MAX(id), 0)::bigint AS max_id FROM products');
            snapshotId = Number(snap.rows[0].max_id);
        }

        const conditions = ['id <= $1'];
        const params = [snapshotId];

        if (cursor !== null) {
            params.push(cursor);
            conditions.push(`id < $${params.length}`);
        }
        if (category !== null) {
            params.push(category);
            conditions.push(`category = $${params.length}`);
        }

        params.push(limit + 1);
        const sql = `SELECT id, name, description, price, category, created_at, updated_at
                     FROM products
                     WHERE ${conditions.join(' AND ')}
                     ORDER BY id DESC
                     LIMIT $${params.length}`;

        const { rows } = await pool.query(sql, params);
        const hasMore = rows.length > limit;
        const data = hasMore ? rows.slice(0, limit) : rows;
        const nextCursor = data.length ? data[data.length - 1].id : null;

        res.json({ data, pagination: { snapshot_id: snapshotId, next_cursor: hasMore ? nextCursor : null, has_more: hasMore, limit } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/categories', async (_req, res) => {
    try {
        const { rows } = await pool.query('SELECT DISTINCT category FROM products ORDER BY category');
        res.json({ data: rows.map(r => r.category) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/products', async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        if (!name || !price || !category) return res.status(400).json({ error: 'name, price, and category are required' });
        const { rows } = await pool.query(
            `INSERT INTO products (name, description, price, category) VALUES ($1, $2, $3, $4) RETURNING *`,
            [name, description || null, price, category]
        );
        res.status(201).json({ data: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, category } = req.body;
        const { rows } = await pool.query(
            `UPDATE products SET name = COALESCE($1, name), description = COALESCE($2, description), price = COALESCE($3, price), category = COALESCE($4, category), updated_at = NOW() WHERE id = $5 RETURNING *`,
            [name || null, description || null, price || null, category || null, id]
        );
        if (!rows.length) return res.status(404).json({ error: 'Product not found' });
        res.json({ data: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
