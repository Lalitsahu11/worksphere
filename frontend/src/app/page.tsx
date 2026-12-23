
const projects = [
  {
    name: "Website Redesign",
    category: "Design",
    progress: 75,
    color: "bg-blue-500",
    status: "In Progress",
  },
  {
    name: "Mobile Application",
    category: "Development",
    progress: 45,
    color: "bg-violet-500",
    status: "In Progress",
  },
  {
    name: "Marketing Campaign",
    category: "Marketing",
    progress: 90,
    color: "bg-emerald-500",
    status: "Almost Done",
  },
];

const tasks = [
  { name: "Create dashboard wireframes", project: "Website Redesign", priority: "High", status: "In Progress" },
  { name: "Review API documentation", project: "Mobile Application", priority: "Medium", status: "Pending" },
  { name: "Prepare campaign report", project: "Marketing Campaign", priority: "Low", status: "Completed" },
  { name: "Fix responsive layout", project: "Website Redesign", priority: "High", status: "Pending" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800 md:flex">
      {/* Sidebar */}
      <aside className="w-full border-r border-slate-200 bg-white px-6 py-7 md:min-h-screen md:w-64">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            W
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">WorkSphere</h1>
            <p className="text-xs text-slate-400">Workspace platform</p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
          <div className="flex items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3 font-semibold text-indigo-700">
            <span>▦</span> Dashboard
          </div>
          <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
            <span>▣</span> Projects
          </div>
          <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
            <span>✓</span> My Tasks
          </div>
          <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
            <span>◷</span> Calendar
          </div>
          <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
            <span>◉</span> Team Members
          </div>
        </nav>

        <div className="mt-10 rounded-2xl bg-indigo-50 p-4">
          <p className="font-semibold text-indigo-900">Need a hand?</p>
          <p className="mt-2 text-xs leading-5 text-indigo-700">
            Organize your work and keep your team moving forward.
          </p>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-5">
          <p className="text-sm font-medium text-slate-600">⚙ Settings</p>
        </div>
      </aside>

      {/* Main content */}
      <section className="min-w-0 flex-1 px-5 py-7 md:px-10">
        {/* Header */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Workspace / Overview</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              Dashboard
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back! Here&apos;s what&apos;s happening today.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 sm:block">
              🔔 Notifications
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              LS
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Lalit Sahu</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </header>

        {/* Overview cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Total Projects", value: "12", icon: "▦", note: "+2 this month", color: "bg-blue-50 text-blue-600" },
            { title: "Active Tasks", value: "28", icon: "✓", note: "8 due this week", color: "bg-violet-50 text-violet-600" },
            { title: "Team Members", value: "16", icon: "◉", note: "Across 4 teams", color: "bg-emerald-50 text-emerald-600" },
            { title: "Completed", value: "84", icon: "↗", note: "Tasks completed", color: "bg-amber-50 text-amber-600" },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{card.title}</p>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${card.color}`}>
                  {card.icon}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-bold">{card.value}</h3>
              <p className="mt-2 text-xs text-slate-400">{card.note}</p>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Recent Projects</h3>
              <p className="mt-1 text-sm text-slate-400">Track your ongoing work</p>
            </div>
            <span className="text-sm font-semibold text-indigo-600">View all →</span>
          </div>

          <div className="space-y-6">
            {projects.map((project) => (
              <div key={project.name}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{project.name}</p>
                    <p className="mt-1 text-xs text-slate-400">{project.category}</p>
                  </div>
                  <span className="text-sm font-semibold">{project.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${project.color}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">{project.status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-lg font-bold">My Tasks</h3>
            <p className="mt-1 text-sm text-slate-400">Your latest assigned tasks</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-4 font-medium">Task</th>
                  <th className="pb-4 font-medium">Project</th>
                  <th className="pb-4 font-medium">Priority</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.name} className="border-b border-slate-50 last:border-0">
                    <td className="py-4 font-medium">{task.name}</td>
                    <td className="py-4 text-slate-500">{task.project}</td>
                    <td className="py-4">
                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs">
                        {task.priority}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`rounded-lg px-2 py-1 text-xs font-medium ${
                        task.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : task.status === "In Progress"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          © 2026 WorkSphere. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
