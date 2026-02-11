const pool = require('./backend/db');

async function checkProducts() {
    try {
        const res = await pool.query('SELECT COUNT(*) FROM public.products');
        console.log('Total products:', res.rows[0].count);
        process.exit(0);
    } catch (err) {
        console.error('Check failed:', err.message);
        process.exit(1);
    }
}

checkProducts();
