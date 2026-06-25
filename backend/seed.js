const pool = require('./db');
const categories = ['Electronics', 'Fashion', 'Books', 'Sports', 'Home'];
const TOTAL = 200000;
const BATCH_SIZE = 5000;

async function seed() {
    console.log('Setting up schema...');

    await pool.query(`
        CREATE TABLE IF NOT EXISTS products (
            id          BIGSERIAL PRIMARY KEY,
            name        VARCHAR(255) NOT NULL,
            description TEXT,
            price       NUMERIC(10,2) NOT NULL,
            category    VARCHAR(100) NOT NULL,
            created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS description TEXT;`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_products_id_desc ON products (id DESC);`);
    await pool.query(`CREATE INDEX IF NOT EXISTS idx_products_category_id ON products (category, id DESC);`);
    console.log('Schema ready.');

    const { rows } = await pool.query('SELECT COUNT(*)::int AS cnt FROM products');
    const count = rows[0].cnt;
    if (count >= TOTAL) {
        console.log(`Already have ${count} products, skipping seed.`);
        process.exit(0);
    }

    if (count > 0) {
        console.log(`Found ${count} products, truncating for clean seed...`);
        await pool.query('TRUNCATE products RESTART IDENTITY');
    }

    console.log(`Seeding ${TOTAL} products in batches of ${BATCH_SIZE}...`);
    const startTime = Date.now();
    const batchCount = TOTAL / BATCH_SIZE;

    for (let batch = 0; batch < batchCount; batch++) {
        const values = [];
        const placeholders = [];

        for (let i = 0; i < BATCH_SIZE; i++) {
            const productNo = batch * BATCH_SIZE + i + 1;
            const name = `Product ${productNo}`;
            const description = `Description for product ${productNo}. High-quality item in great condition.`;
            const category = categories[Math.floor(Math.random() * categories.length)];
            const price = (Math.random() * 10000).toFixed(2);
            const createdAt = new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000));
            const idx = i * 6;

            placeholders.push(`($${idx + 1},$${idx + 2},$${idx + 3},$${idx + 4},$${idx + 5},$${idx + 6})`);
            values.push(name, description, category, price, createdAt, createdAt);
        }

        await pool.query(`INSERT INTO products (name, description, category, price, created_at, updated_at) VALUES ${placeholders.join(',')}`, values);
        console.log(`  Batch ${batch + 1}/${batchCount} (${(((batch + 1) * BATCH_SIZE / TOTAL) * 100).toFixed(0)}%)`);
    }

    console.log(`\nDone! Seeded ${TOTAL} products in ${((Date.now() - startTime) / 1000).toFixed(1)}s.`);
    process.exit(0);
}

seed().catch(err => {
    console.error('Seed failed:', err);
    process.exit(1);
});