import { AdminSidebar } from "@/components/admin-sidebar";

export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="mesh-bg flex-1 overflow-auto">
        <div className="min-h-full bg-muted/15">{children}</div>
      </div>
    </div>
  );
}
