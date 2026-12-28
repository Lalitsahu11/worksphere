import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import AuthGuard from "@/components/AuthGuard";

const { mockReplace } = vi.hoisted(() => ({
  mockReplace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

describe("AuthGuard", () => {
  beforeEach(() => {
    sessionStorage.clear();
    mockReplace.mockClear();
  });

  it("redirects unauthenticated users to login", async () => {
    render(
      <AuthGuard role="owner">
        <h1>Owner Dashboard</h1>
      </AuthGuard>
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/");
    });

    expect(screen.queryByText("Owner Dashboard")).not.toBeInTheDocument();
  });

  it("redirects users with the wrong role", async () => {
    sessionStorage.setItem("worksphere_token", "test-token");
    sessionStorage.setItem(
      "worksphere_user",
      JSON.stringify({ memberships: [{ role: "member" }] })
    );

    render(
      <AuthGuard role="owner">
        <h1>Owner Dashboard</h1>
      </AuthGuard>
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/member");
    });

    expect(screen.queryByText("Owner Dashboard")).not.toBeInTheDocument();
  });

  it("renders content for an authorized role", async () => {
    sessionStorage.setItem("worksphere_token", "test-token");
    sessionStorage.setItem(
      "worksphere_user",
      JSON.stringify({ memberships: [{ role: "owner" }] })
    );

    render(
      <AuthGuard role="owner">
        <h1>Owner Dashboard</h1>
      </AuthGuard>
    );

    expect(
      await screen.findByRole("heading", { name: "Owner Dashboard" })
    ).toBeInTheDocument();

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("clears invalid session data", async () => {
    sessionStorage.setItem("worksphere_token", "test-token");
    sessionStorage.setItem("worksphere_user", "invalid-json");

    render(
      <AuthGuard role="owner">
        <h1>Owner Dashboard</h1>
      </AuthGuard>
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/");
    });

    expect(sessionStorage.getItem("worksphere_token")).toBeNull();
    expect(sessionStorage.getItem("worksphere_user")).toBeNull();
  });
});
