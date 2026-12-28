import DashboardLayout from "@/components/DashboardLayout";
import AuthGuard from "@/components/AuthGuard";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="owner">
      <DashboardLayout role="owner">
        {children}
      </DashboardLayout>
    </AuthGuard>
  );
}