import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  sectionNumber: text("section_number").notNull().default("01"),
  slug: text("slug").notNull().unique(),
  nameBn: text("name_bn").notNull(),
  nameEn: text("name_en").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  badge: text("badge").notNull().default(""),
  isFreeSection: boolean("is_free_section").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  shortDescription: text("short_description").notNull().default(""),
  highlights: text("highlights").notNull().default(""),
  thumbnailUrl: text("thumbnail_url").notNull().default(""),
  instructorName: text("instructor_name").notNull().default(""),
  badge: text("badge").notNull().default(""),
  originalPrice: integer("original_price").notNull().default(0),
  discountPercent: integer("discount_percent").notNull().default(0),
  discountedPrice: integer("discounted_price").notNull().default(0),
  affiliateLink: text("affiliate_link").notNull().default(""),
  whatsappMessage: text("whatsapp_message").notNull().default(""),
  isFeatured: boolean("is_featured").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  brandName: text("brand_name")
    .notNull()
    .default("Rakib's Classroom Partner"),
  brandTagline: text("brand_tagline")
    .notNull()
    .default("অফিশিয়াল অ্যাফিলিয়েট পার্টনার — এক্সক্লুসিভ ডিসকাউন্ট ও স্টুডেন্ট সাপোর্ট"),
  whatsappNumber: text("whatsapp_number").notNull().default("8801746508695"),
  whatsappDisplay: text("whatsapp_display").notNull().default("+880 1746-508695"),
  defaultDiscountPercent: integer("default_discount_percent").notNull().default(5),
  announcementText: text("announcement_text")
    .notNull()
    .default("অফিশিয়াল অ্যাফিলিয়েট ডিসকাউন্ট! যেকোনো কোর্সে বিশেষ ছাড় + সরাসরি WhatsApp গাইডলাইন"),
  facebookUrl: text("facebook_url").notNull().default(""),
  youtubeUrl: text("youtube_url").notNull().default(""),
  supportEmail: text("support_email").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
export type SiteSettings = typeof siteSettings.$inferSelect;
