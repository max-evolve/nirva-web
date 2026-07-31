// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Pool } from "pg"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// SAST-TEST-FIXTURE: intentionally vulnerable, do not deploy or call at runtime
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

export async function searchUsersByName(name: string) {
  const query = `SELECT id, name, email FROM users WHERE name = '${name}'`
  return pool.query(query) // tainted string passed directly into query sink
}
