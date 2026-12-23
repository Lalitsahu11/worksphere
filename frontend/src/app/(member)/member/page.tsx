export default function MemberDashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Team Member
        </h1>

        <p className="mt-2 text-slate-600">
          View your assigned tasks and track your work progress.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard title="My Tasks" value="12" />
          <DashboardCard title="In Progress" value="5" />
          <DashboardCard title="Completed" value="18" />
          <DashboardCard title="Pending" value="4" />
        </div>
      </div>
    </main>
  );
}

function DashboardCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h2 className="mt-3 text-2xl font-bold text-slate-900">{value}</h2>
    </div>
  );
}