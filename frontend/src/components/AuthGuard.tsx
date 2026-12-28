"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type DashboardRole = "admin" | "owner" | "manager" | "member";

const dashboardRoutes: Record<DashboardRole, string> = {
  admin: "/admin",
  owner: "/owner",
  manager: "/manager",
  member: "/member",
};

export default function AuthGuard({
  children,
  role,
}: {
  children: React.ReactNode;
  role: DashboardRole;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem("worksphere_token");
    const savedUser = sessionStorage.getItem("worksphere_user");

    if (!token || !savedUser) {
      router.replace("/");
      return;
    }

    try {
      const user = JSON.parse(savedUser);
      const memberships = Array.isArray(user.memberships)
        ? user.memberships
        : [];

      const hasRole = memberships.some(
        (membership: { role?: string }) => membership.role === role
      );

      if (!hasRole) {
        const actualRole = memberships[0]?.role as DashboardRole | undefined;
        router.replace(
          actualRole && dashboardRoutes[actualRole]
            ? dashboardRoutes[actualRole]
            : "/"
        );
        return;
      }

      setAuthorized(true);
    } catch {
      sessionStorage.removeItem("worksphere_token");
      sessionStorage.removeItem("worksphere_user");
      router.replace("/");
    }
  }, [router, role]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking authentication...
      </div>
    );
  }

  return <>{children}</>;
}
