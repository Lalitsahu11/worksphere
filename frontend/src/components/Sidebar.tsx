
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DashboardRole } from "./DashboardLayout";

const navigation: Record<
  DashboardRole,
  { name: string; href: string }[]
> = {
  admin: [{ name: "Admin Dashboard", href: "/admin" }],
  owner: [{ name: "Owner Dashboard", href: "/owner" }],
  manager: [{ name: "Manager Dashboard", href: "/manager" }],
  member: [{ name: "Member Dashboard", href: "/member" }],
};

export default function Sidebar({ role }: { role: DashboardRole }) {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen w-64 shrink-0 bg-slate-900 p-6 text-white">
      <h2 className="mb-2 text-2xl font-bold">WorkSphere</h2>
      <p className="mb-8 text-sm text-slate-400">
        Project Management
      </p>

      <nav className="space-y-2">
        {navigation[role].map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 text-sm transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
