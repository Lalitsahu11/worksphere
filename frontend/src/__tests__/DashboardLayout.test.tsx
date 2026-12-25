
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DashboardLayout from "@/components/DashboardLayout";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
}));

describe("DashboardLayout", () => {
  it("renders the workspace header and child content", () => {
    render(
      <DashboardLayout>
        <h1>Admin Dashboard</h1>
      </DashboardLayout>
    );

    expect(
      screen.getByText("WorkSphere Workspace")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Admin Dashboard" })
    ).toBeInTheDocument();
  });

  it.each([
    ["admin", "Admin Dashboard", "/admin", "Platform Administrator"],
    ["owner", "Owner Dashboard", "/owner", "Organization Owner"],
    ["manager", "Manager Dashboard", "/manager", "Project Manager"],
    ["member", "Member Dashboard", "/member", "Team Member"],
  ] as const)(
    "renders only the %s navigation",
    (role, dashboard, href, title) => {
      render(
        <DashboardLayout role={role}>
          <h1>{dashboard}</h1>
        </DashboardLayout>
      );

      expect(
        screen.getByRole("link", { name: dashboard })
      ).toHaveAttribute("href", href);

      expect(screen.getByText(title)).toBeInTheDocument();

      expect(
        screen.getAllByRole("link")
      ).toHaveLength(1);
    }
  );
});
