import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { categories } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { slugify } from "@/lib/utils";

interface CategoryPayload {
  id?: number;
  sectionNumber?: string;
  nameBn: string;
  nameEn?: string;
  subtitle?: string;
  badge?: string;
  isFreeSection?: boolean;
  isActive?: boolean;
  sortOrder?: number;
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as CategoryPayload;
    if (!body.nameBn?.trim()) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.nameEn?.trim() || body.nameBn.trim());
    const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;

    const [created] = await db
      .insert(categories)
      .values({
        sectionNumber: (body.sectionNumber ?? "07").trim(),
        slug,
        nameBn: body.nameBn.trim(),
        nameEn: (body.nameEn ?? body.nameBn).trim(),
        subtitle: (body.subtitle ?? "").trim(),
        badge: (body.badge ?? "").trim(),
        isFreeSection: Boolean(body.isFreeSection),
        isActive: body.isActive ?? true,
        sortOrder: Number(body.sortOrder ?? 10),
      })
      .returning();

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ category: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create category" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as Partial<CategoryPayload> & { id: number };
    if (!body.id) {
      return NextResponse.json(
        { error: "Category ID is required." },
        { status: 400 }
      );
    }

    const updateValues: Record<string, unknown> = {};
    if (body.sectionNumber !== undefined)
      updateValues.sectionNumber = body.sectionNumber.trim();
    if (body.nameBn !== undefined) updateValues.nameBn = body.nameBn.trim();
    if (body.nameEn !== undefined) updateValues.nameEn = body.nameEn.trim();
    if (body.subtitle !== undefined) updateValues.subtitle = body.subtitle.trim();
    if (body.badge !== undefined) updateValues.badge = body.badge.trim();
    if (body.isFreeSection !== undefined)
      updateValues.isFreeSection = Boolean(body.isFreeSection);
    if (body.isActive !== undefined)
      updateValues.isActive = Boolean(body.isActive);
    if (body.sortOrder !== undefined)
      updateValues.sortOrder = Number(body.sortOrder);

    const [updated] = await db
      .update(categories)
      .set(updateValues)
      .where(eq(categories.id, Number(body.id)))
      .returning();

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ category: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update category" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
      return NextResponse.json(
        { error: "Category ID is required." },
        { status: 400 }
      );
    }

    await db.delete(categories).where(eq(categories.id, id));

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete category" },
      { status: 500 }
    );
  }
}
