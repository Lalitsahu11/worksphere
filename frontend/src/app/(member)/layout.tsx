import DashboardLayout from "@/components/DashboardLayout";

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}