
import Sidebar from "./Sidebar";
import AIAssistant from "./AIAssistant";

export type DashboardRole = "admin" | "owner" | "manager" | "member";

export default function DashboardLayout({
  children,
  role = "admin",
}: {
  children: React.ReactNode;
  role?: DashboardRole;
}) {
  const roleTitles: Record<DashboardRole, string> = {
    admin: "Platform Administrator",
    owner: "Organization Owner",
    manager: "Project Manager",
    member: "Team Member",
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar role={role} />

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
          <h2 className="text-lg font-semibold text-slate-800">
            WorkSphere Workspace
          </h2>

          <div className="text-sm font-medium text-slate-600">
            {roleTitles[role]}
          </div>
        </header>

        {children}

        <AIAssistant />
      </main>
    </div>
  );
}
