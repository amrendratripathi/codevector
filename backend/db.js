const { Pool } = require('pg');

const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_vrhlT75ebaVF@ep-holy-tree-atayncjp.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require'
});

module.exports = pool;