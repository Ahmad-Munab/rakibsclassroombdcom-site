import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data";
import {
  isAdminAuthenticated,
  isUsingDefaultAdminPassword,
} from "@/lib/auth";
import { Navbar } from "@/components/navbar";
import { AdminLoginForm } from "@/components/admin/login-form";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | Rakib's Classroom Partner",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [authenticated, data] = await Promise.all([
    isAdminAuthenticated(),
    getStorefrontData({ includeUnpublished: true }),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={data.settings} />
      <main className="flex-1 pt-24 pb-12">
        {authenticated ? (
          <AdminDashboard
            categories={data.categories}
            courses={data.allCourses}
            settings={data.settings}
            dbConnected={data.dbConnected}
          />
        ) : (
          <div className="px-4 py-12">
            <AdminLoginForm
              usingDefaultPassword={isUsingDefaultAdminPassword()}
            />
          </div>
        )}
      </main>
    </div>
  );
}
