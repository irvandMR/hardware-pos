import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth-guard";
import { NextResponse } from "next/server";
import { z } from "zod";

const ProductUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(120).optional(),
  sku: z.string().min(1, "SKU is required").max(50).optional(),
  categoryId: z.string().min(1, "Category is required").optional(),
  price: z.number().int().min(0, "Price must be positive").optional(),
  stockQty: z.number().int().min(0, "Stock cannot be negative").optional(),
  lowStockThreshold: z.number().int().min(0).optional(),
});

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireSession();
  if (error) return error;

  const id = (await params).id;

  try {
    const product = await db.product.findUnique({
      where: { id },
      include: { category: true },
    });
    
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });
    
    return NextResponse.json({
      ...product,
      isLowStock: product.stockQty <= product.lowStockThreshold,
    });
  } catch (e) {
    console.error("GET /api/products/[id]:", e);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireSession();
  if (error) return error;

  const id = (await params).id;

  try {
    const body = await req.json();
    const parsed = ProductUpdateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    if (parsed.data.sku) {
      const existingSku = await db.product.findUnique({ where: { sku: parsed.data.sku } });
      if (existingSku && existingSku.id !== id) {
        return NextResponse.json({ error: "SKU already exists" }, { status: 400 });
      }
    }

    const product = await db.product.update({
      where: { id },
      data: parsed.data,
      include: { category: true },
    });

    return NextResponse.json(product);
  } catch (e) {
    console.error("PATCH /api/products/[id]:", e);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireSession();
  if (error) return error;

  const id = (await params).id;

  try {
    await db.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("DELETE /api/products/[id]:", e);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
