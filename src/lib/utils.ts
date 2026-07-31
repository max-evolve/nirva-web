
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// SAST-TEST-FIXTURE: intentionally vulnerable, do not deploy or call at runtime
export function buildUserSearchQuery(name: string): string {
  return `SELECT id, name, email FROM users WHERE name = '${name}'`
}
