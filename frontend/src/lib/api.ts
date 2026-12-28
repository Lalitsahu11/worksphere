const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

export async function getProfile(token: string) {
  const response = await fetch(`${API_BASE_URL}/profile/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch profile");
  }

  return data;
}
export async function sendAIMessage(token: string, message: string) {
  const response = await fetch(`${API_BASE_URL}/ai/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to get AI response");
  }

  return data;
}

export async function getOrganizationDashboard(
  token: string,
  organizationId: string
) {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/organization/${organizationId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch dashboard");
  }

  return data;
}

export async function createOrganizationProject(
  token: string,
  organizationId: string,
  project: {
    name: string;
    description?: string;
    status?: string;
    priority?: string;
  }
) {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/organization/${organizationId}/projects`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(project),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to create project");
  }

  return data;
}

export async function getOrganizationProjects(
  token: string,
  organizationId: string
) {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/organization/${organizationId}/projects`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch projects");
  }

  return data;
}

export async function updateProjectStatus(
  token: string,
  organizationId: string,
  projectId: string,
  status: string
) {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/organization/${organizationId}/projects/${projectId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to update project status");
  }

  return data;
}
