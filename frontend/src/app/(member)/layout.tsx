import DashboardLayout from "@/components/DashboardLayout";
import AuthGuard from "@/components/AuthGuard";

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="member">
      <DashboardLayout role="member">
        {children}
      </DashboardLayout>
    </AuthGuard>
  );
}