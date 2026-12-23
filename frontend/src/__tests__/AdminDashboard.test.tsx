import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AdminDashboard from "@/app/(admin)/admin/page";

describe("AdminDashboard", () => {
  it("renders the administrator heading and welcome message", () => {
    render(<AdminDashboard />);

    expect(
      screen.getByRole("heading", { name: "Platform Administrator" })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Welcome to the WorkSphere administration dashboard."
      )
    ).toBeInTheDocument();
  });

  it("renders all four dashboard metrics", () => {
    render(<AdminDashboard />);

    expect(screen.getByText("Organizations")).toBeInTheDocument();
    expect(screen.getByText("24")).toBeInTheDocument();

    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("156")).toBeInTheDocument();

    expect(screen.getByText("Active Projects")).toBeInTheDocument();
    expect(screen.getByText("48")).toBeInTheDocument();

    expect(screen.getByText("System Status")).toBeInTheDocument();
    expect(screen.getByText("Healthy")).toBeInTheDocument();
  });
});