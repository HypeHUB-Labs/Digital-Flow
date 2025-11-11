// Supabase PostgreSQL database configuration
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Construct Supabase connection string
const supabaseUrl = process.env.SUPABASE_URL;
const supabasePassword = process.env.SUPABASE_DB_PASSWORD;

if (!supabaseUrl || !supabasePassword) {
  throw new Error(
    "SUPABASE_URL and SUPABASE_DB_PASSWORD must be set. Did you forget to add Supabase credentials?",
  );
}

// Extract project ref from URL (e.g., kmpyeobxpveqajpbqsjb from https://kmpyeobxpveqajpbqsjb.supabase.co)
const projectRef = supabaseUrl.replace('https://', '').split('.')[0];

// Use Supavisor pooler with transaction mode (IPv4 compatible, required for Replit)
// IMPORTANT: Set SUPABASE_REGION env var to match your project's actual region
const region = process.env.SUPABASE_REGION || 'us-east-1';
const connectionString = `postgresql://postgres.${projectRef}:${supabasePassword}@aws-0-${region}.pooler.supabase.com:6543/postgres`;

export const pool = new Pool({ 
  connectionString,
  ssl: { rejectUnauthorized: false }  // Required for Supabase TLS connections
});

export const db = drizzle(pool, { schema });