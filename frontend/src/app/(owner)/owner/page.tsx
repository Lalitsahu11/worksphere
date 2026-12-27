"use client";

import { useEffect, useState } from "react";
import { getOrganizationDashboard } from "@/lib/api";

interface DashboardStats {
  team_members: string;
  total_projects: string;
  active_projects: string;
  pending_invitations: string;
}

export default function OwnerDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const token = sessionStorage.getItem("worksphere_token");
        const savedUser = sessionStorage.getItem("worksphere_user");

        if (!token || !savedUser) {
          throw new Error("Please sign in again.");
        }

        const user = JSON.parse(savedUser);
        const membership = user.memberships?.find(
          (item: { role: string }) => item.role === "owner"
        );

        if (!membership?.organization_id) {
          throw new Error("Organization membership not found.");
        }

        const data = await getOrganizationDashboard(
          token,
          membership.organization_id
        );

        if (active) {
          setStats(data.stats);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load dashboard."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { title: "Team Members", value: stats?.team_members },
    { title: "Total Projects", value: stats?.total_projects },
    { title: "Active Projects", value: stats?.active_projects },
    { title: "Pending Invitations", value: stats?.pending_invitations },
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Organization Owner
        </h1>

        <p className="mt-2 text-slate-600">
          Manage your organization, teams and projects from one place.
        </p>

        {loading && (
          <p className="mt-8 text-slate-600" role="status">
            Loading organization statistics...
          </p>
        )}

        {error && (
          <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-700" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <div key={card.title} className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">
                  {card.value ?? 0}
                </h2>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
