// src/db.ts
import { Pool } from 'pg';

export const pool = new Pool({
    user: 'postgres', 
    host: 'db',
    database: 'Inventory',
    password: 'truongyi247',
    port: 5432,
});