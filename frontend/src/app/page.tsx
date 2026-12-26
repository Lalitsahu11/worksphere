
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginUser, getProfile } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setError("");
  setLoading(true);

  try {
    const data = await loginUser(email, password);

    sessionStorage.setItem("worksphere_token", data.token);

    const profile = await getProfile(data.token);

    sessionStorage.setItem(
      "worksphere_user",
      JSON.stringify({
        ...data.user,
        memberships: profile.memberships,
      })
    );

    const role = profile.memberships?.[0]?.role;

    const dashboardRoutes: Record<string, string> = {
      admin: "/admin",
      owner: "/owner",
      manager: "/manager",
      member: "/member",
    };

    if (!role || !dashboardRoutes[role]) {
      sessionStorage.removeItem("worksphere_token");
      sessionStorage.removeItem("worksphere_user");
      throw new Error("No valid organization role found.");
    }

    router.replace(dashboardRoutes[role]);
  } catch (err) {
    sessionStorage.removeItem("worksphere_token");
    sessionStorage.removeItem("worksphere_user");

    setError(
      err instanceof Error ? err.message : "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
}

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold text-white">
            W
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome to WorkSphere
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to access your workspace
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          WorkSphere Project Management Platform
        </p>
      </section>
    </main>
  );
}
