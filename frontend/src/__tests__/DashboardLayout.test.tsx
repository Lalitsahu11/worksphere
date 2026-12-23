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

  it("renders navigation links for all user roles", () => {
    render(
      <DashboardLayout>
        <h1>Admin Dashboard</h1>
      </DashboardLayout>
    );

    expect(screen.getByRole("link", { name: "Admin Dashboard" })).toHaveAttribute(
      "href",
      "/admin"
    );

    expect(screen.getByRole("link", { name: "Owner Dashboard" })).toHaveAttribute(
      "href",
      "/owner"
    );

    expect(screen.getByRole("link", { name: "Manager Dashboard" })).toHaveAttribute(
      "href",
      "/manager"
    );

    expect(screen.getByRole("link", { name: "Member Dashboard" })).toHaveAttribute(
      "href",
      "/member"
    );
  });
});