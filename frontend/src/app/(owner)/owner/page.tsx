export default function OwnerDashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Organization Owner
        </h1>

        <p className="mt-2 text-slate-600">
          Manage your organization, teams and projects from one place.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard title="Team Members" value="32" />
          <DashboardCard title="Total Projects" value="18" />
          <DashboardCard title="Active Projects" value="12" />
          <DashboardCard title="Pending Invitations" value="5" />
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