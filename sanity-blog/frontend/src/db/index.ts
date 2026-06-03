import 'dotenv/config';
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "./schema"; 

// Tambahkan mode: "default" untuk memuaskan kriteria TypeScript Drizzle
const db = drizzle(process.env.DATABASE_URL!, { 
  schema, 
  mode: "default" 
});

export default db;