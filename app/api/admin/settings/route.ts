import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { siteSettings } from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/auth";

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
    const body = (await request.json()) as Record<string, unknown>;

    const values = {
      id: 1,
      brandName: String(body.brandName ?? "Rakib's Classroom Partner").trim(),
      brandTagline: String(body.brandTagline ?? "").trim(),
      whatsappNumber: String(body.whatsappNumber ?? "").trim(),
      whatsappDisplay: String(body.whatsappDisplay ?? "").trim(),
      defaultDiscountPercent: Math.max(
        0,
        Math.min(95, Number(body.defaultDiscountPercent ?? 5))
      ),
      announcementText: String(body.announcementText ?? "").trim(),
      facebookUrl: String(body.facebookUrl ?? "").trim(),
      youtubeUrl: String(body.youtubeUrl ?? "").trim(),
      supportEmail: String(body.supportEmail ?? "").trim(),
      updatedAt: new Date(),
    };

    const existing = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, 1));

    if (existing.length === 0) {
      await db.insert(siteSettings).values(values);
    } else {
      await db.update(siteSettings).set(values).where(eq(siteSettings.id, 1));
    }

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/admin");

    return NextResponse.json({ settings: values });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
