import { defineConfig } from "drizzle-kit";

// Construct Supabase connection string
const supabaseUrl = process.env.SUPABASE_URL;
const supabasePassword = process.env.SUPABASE_DB_PASSWORD;

if (!supabaseUrl || !supabasePassword) {
  throw new Error("SUPABASE_URL and SUPABASE_DB_PASSWORD must be set");
}

// Extract project ref from URL
const projectRef = supabaseUrl.replace('https://', '').split('.')[0];

// Use Supavisor pooler with transaction mode (IPv4 compatible, required for Replit)
// IMPORTANT: Set SUPABASE_REGION env var to match your project's actual region  
const region = process.env.SUPABASE_REGION || 'us-east-1';
const connectionString = `postgresql://postgres.${projectRef}:${supabasePassword}@aws-0-${region}.pooler.supabase.com:6543/postgres`;

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: connectionString,
  },
});
