import dotenv from "dotenv";
dotenv.config();
import { db } from "./src/db";
import { sql } from "drizzle-orm";

async function main() {
  try {
    const res = await db.execute(sql`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'employees'
      ORDER BY ordinal_position;
    `);
    console.log("COLUMNS IN employees:", res.rows);

    const tables = await db.execute(sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public';
    `);
    console.log("TABLES IN DB:", tables.rows.map(r => r.table_name));
  } catch (err) {
    console.error("DB error:", err);
  }
  process.exit(0);
}

main();
