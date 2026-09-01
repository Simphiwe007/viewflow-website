// lib/db.ts
//
// Matches the exact pattern used in the real backend's db/index.js —
// same DATABASE_URL, same pg Pool approach, so this connects to the
// identical database your existing Express app and dashboard.html use.

import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("localhost") ? false : { rejectUnauthorized: false },
});

export default pool;
