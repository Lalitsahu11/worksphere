import Sidebar from "./Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
          <h2 className="text-lg font-semibold text-slate-800">
            WorkSphere Workspace
          </h2>

          <div className="text-sm text-slate-600">
            Administrator
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}