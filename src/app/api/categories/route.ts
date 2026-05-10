import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth-guard";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { session, error } = await requireSession();
  if (error) return error;

  try {
    const categories = await db.category.findMany({
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ data: categories });
  } catch (e) {
    console.error("GET /api/categories:", e);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
