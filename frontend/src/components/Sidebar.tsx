"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Admin Dashboard", href: "/admin" },
  { name: "Owner Dashboard", href: "/owner" },
  { name: "Manager Dashboard", href: "/manager" },
  { name: "Member Dashboard", href: "/member" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen w-64 bg-slate-900 p-6 text-white">
      <h2 className="mb-2 text-2xl font-bold">WorkSphere</h2>
      <p className="mb-8 text-sm text-slate-400">
        Project Management
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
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