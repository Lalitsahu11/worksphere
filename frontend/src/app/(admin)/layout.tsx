import DashboardLayout from "@/components/DashboardLayout";
import AuthGuard from "@/components/AuthGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="admin">
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGuard>
  );
}