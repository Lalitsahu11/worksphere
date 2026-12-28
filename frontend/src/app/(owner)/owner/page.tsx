"use client";

import { useEffect, useState } from "react";
import {
  createOrganizationProject,
  getOrganizationDashboard,
  getOrganizationProjects,
  updateProjectStatus,
} from "@/lib/api";

interface DashboardStats {
  team_members: string;
  total_projects: string;
  active_projects: string;
  pending_invitations: string;
}

interface Project {
  id: string;
  name: string;
  description: string | null;
  status: string;
  priority: string;
  created_at: string;
}

export default function OwnerDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");
  const [updatingProject, setUpdatingProject] = useState("");

  async function loadDashboardData(currentToken: string, orgId: string) {
    const [dashboardData, projectData] = await Promise.all([
      getOrganizationDashboard(currentToken, orgId),
      getOrganizationProjects(currentToken, orgId),
    ]);

    setStats(dashboardData.stats);
    setProjects(projectData.projects);
  }

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const savedToken = sessionStorage.getItem("worksphere_token");
        const savedUser = sessionStorage.getItem("worksphere_user");

        if (!savedToken || !savedUser) {
          throw new Error("Please sign in again.");
        }

        const user = JSON.parse(savedUser);
        const membership = user.memberships?.find(
          (item: { role: string }) => item.role === "owner"
        );

        if (!membership?.organization_id) {
          throw new Error("Organization membership not found.");
        }

        if (active) {
          setToken(savedToken);
          setOrganizationId(membership.organization_id);
        }

        const [dashboardData, projectData] = await Promise.all([
          getOrganizationDashboard(savedToken, membership.organization_id),
          getOrganizationProjects(savedToken, membership.organization_id),
        ]);

        if (active) {
          setStats(dashboardData.stats);
          setProjects(projectData.projects);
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

  async function handleStatusChange(projectId: string, status: string) {
    setError("");
    setMessage("");

    try {
      setUpdatingProject(projectId);
      await updateProjectStatus(token, organizationId, projectId, status);
      await loadDashboardData(token, organizationId);
      setMessage("Project status updated successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update status.");
    } finally {
      setUpdatingProject("");
    }
  }

  async function handleCreateProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!projectName.trim()) {
      setError("Project name is required.");
      return;
    }

    try {
      setCreating(true);

      await createOrganizationProject(token, organizationId, {
        name: projectName.trim(),
        description: description.trim(),
        priority,
      });

      setProjectName("");
      setDescription("");
      setPriority("medium");
      setMessage("Project created successfully!");

      await loadDashboardData(token, organizationId);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create project."
      );
    } finally {
      setCreating(false);
    }
  }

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
            Loading organization dashboard...
          </p>
        )}

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-700" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="mt-6 rounded-lg bg-green-50 p-4 text-green-700" role="status">
            {message}
          </p>
        )}

        {!loading && !error && (
          <>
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

            <section className="mt-10 max-w-2xl rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">
                Create New Project
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a new project to your organization.
              </p>

              <form onSubmit={handleCreateProject} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="projectName" className="mb-2 block text-sm font-medium text-slate-700">
                    Project Name
                  </label>
                  <input
                    id="projectName"
                    value={projectName}
                    onChange={(event) => setProjectName(event.target.value)}
                    maxLength={200}
                    required
                    placeholder="Enter project name"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    rows={3}
                    placeholder="Describe your project"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="priority" className="mb-2 block text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    id="priority"
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {creating ? "Creating..." : "Create Project"}
                </button>
              </form>
            </section>

            <section className="mt-10 rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">
                Your Projects
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                All projects created in your organization.
              </p>

              {projects.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">
                  No projects found. Create your first project above.
                </p>
              ) : (
                <div className="mt-6 space-y-4">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      className="rounded-lg border border-slate-200 p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {project.name}
                          </h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {project.description || "No description provided."}
                          </p>
                        </div>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-700">
                          {project.status.replace("_", " ")}
                        </span>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor={`status-${project.id}`}
                          className="mb-2 block text-sm font-medium text-slate-700"
                        >
                          Update Status
                        </label>
                        <select
                          id={`status-${project.id}`}
                          value={project.status}
                          disabled={updatingProject === project.id}
                          onChange={(event) =>
                            handleStatusChange(project.id, event.target.value)
                          }
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-60"
                        >
                          <option value="planning">Planning</option>
                          <option value="active">Active</option>
                          <option value="on_hold">On Hold</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        {updatingProject === project.id && (
                          <span className="ml-3 text-sm text-slate-500" role="status">
                            Updating...
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                        <span>
                          Priority: <strong className="capitalize">{project.priority}</strong>
                        </span>
                        <span>
                          Created: {new Date(project.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
