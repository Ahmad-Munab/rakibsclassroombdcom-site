import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { courses } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";
import { calculateDiscountedPrice, slugify } from "@/lib/utils";

interface CoursePayload {
  id?: number;
  categoryId: number;
  title: string;
  shortDescription?: string;
  highlights?: string;
  thumbnailUrl?: string;
  instructorName?: string;
  badge?: string;
  originalPrice?: number;
  discountPercent?: number;
  discountedPrice?: number;
  affiliateLink?: string;
  whatsappMessage?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  sortOrder?: number;
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "Database is not configured. Set DATABASE_URL in .env." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as CoursePayload;
    if (!body.title?.trim() || !body.categoryId) {
      return NextResponse.json(
        { error: "Course title and category are required." },
        { status: 400 }
      );
    }

    const originalPrice = Math.max(0, Number(body.originalPrice ?? 0));
    const discountPercent = Math.max(
      0,
      Math.min(95, Number(body.discountPercent ?? 0))
    );
    const discountedPrice =
      body.discountedPrice !== undefined && body.discountedPrice >= 0
        ? Number(body.discountedPrice)
        : calculateDiscountedPrice(originalPrice, discountPercent);

    const slug = `${slugify(body.title)}-${Date.now().toString(36)}`;

    const [created] = await db
      .insert(courses)
      .values({
        categoryId: Number(body.categoryId),
        title: body.title.trim(),
        slug,
        shortDescription: (body.shortDescription ?? "").trim(),
        highlights: (body.highlights ?? "").trim(),
        thumbnailUrl: (body.thumbnailUrl ?? "").trim(),
        instructorName: (body.instructorName ?? "").trim(),
        badge: (body.badge ?? "").trim(),
        originalPrice,
        discountPercent,
        discountedPrice,
        affiliateLink: (body.affiliateLink ?? "").trim(),
        whatsappMessage: (body.whatsappMessage ?? "").trim(),
        isFeatured: Boolean(body.isFeatured),
        isPublished: body.isPublished ?? true,
        sortOrder: Number(body.sortOrder ?? 0),
      })
      .returning();

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ course: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create course" },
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
    const body = (await request.json()) as Partial<CoursePayload> & { id: number };
    if (!body.id) {
      return NextResponse.json({ error: "Course ID is required." }, { status: 400 });
    }

    const updateValues: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (body.categoryId !== undefined) updateValues.categoryId = Number(body.categoryId);
    if (body.title !== undefined) updateValues.title = body.title.trim();
    if (body.shortDescription !== undefined)
      updateValues.shortDescription = body.shortDescription.trim();
    if (body.highlights !== undefined) updateValues.highlights = body.highlights.trim();
    if (body.thumbnailUrl !== undefined)
      updateValues.thumbnailUrl = body.thumbnailUrl.trim();
    if (body.instructorName !== undefined)
      updateValues.instructorName = body.instructorName.trim();
    if (body.badge !== undefined) updateValues.badge = body.badge.trim();
    if (body.originalPrice !== undefined)
      updateValues.originalPrice = Math.max(0, Number(body.originalPrice));
    if (body.discountPercent !== undefined)
      updateValues.discountPercent = Math.max(
        0,
        Math.min(95, Number(body.discountPercent))
      );
    if (body.discountedPrice !== undefined)
      updateValues.discountedPrice = Math.max(0, Number(body.discountedPrice));
    if (body.affiliateLink !== undefined)
      updateValues.affiliateLink = body.affiliateLink.trim();
    if (body.whatsappMessage !== undefined)
      updateValues.whatsappMessage = body.whatsappMessage.trim();
    if (body.isFeatured !== undefined)
      updateValues.isFeatured = Boolean(body.isFeatured);
    if (body.isPublished !== undefined)
      updateValues.isPublished = Boolean(body.isPublished);
    if (body.sortOrder !== undefined)
      updateValues.sortOrder = Number(body.sortOrder);

    const [updated] = await db
      .update(courses)
      .set(updateValues)
      .where(eq(courses.id, Number(body.id)))
      .returning();

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ course: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update course" },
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
      return NextResponse.json({ error: "Course ID is required." }, { status: 400 });
    }

    await db.delete(courses).where(eq(courses.id, id));

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete course" },
      { status: 500 }
    );
  }
}
