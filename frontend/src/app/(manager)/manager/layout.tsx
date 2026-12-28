import DashboardLayout from "@/components/DashboardLayout";
import AuthGuard from "@/components/AuthGuard";

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="manager">
      <DashboardLayout role="manager">
        {children}
      </DashboardLayout>
    </AuthGuard>
  );
}