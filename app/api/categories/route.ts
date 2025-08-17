import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  const { rows } = await db.query("SELECT id, name, slug FROM categories ORDER BY name ASC")
  return NextResponse.json({ categories: rows })
}


