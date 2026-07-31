// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import express from "express"
import { Pool } from "pg"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// SAST-TEST-FIXTURE: intentionally vulnerable, do not deploy or call at runtime
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const app = express()

app.get("/api/search", async (req, res) => {
  const name = req.query.name as string
  const query = `SELECT id, name, email FROM users WHERE name = '${name}'`
  const result = await pool.query(query)
  res.json(result.rows)
})
