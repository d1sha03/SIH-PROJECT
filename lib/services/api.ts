import type { ApiResponse, Hospital, Incident, Report, Role } from "@/lib/types";

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

async function request<T>(url: string, init?: RequestInit): Promise<ApiResponse<T>> {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error("GoldenHour service is temporarily unavailable");
  return response.json() as Promise<ApiResponse<T>>;
}

export const api = {
  auth: {
    login: async (email: string, role: Role) => {
      await delay(300);
      return request<{ token: string; role: Role }>("/api/auth", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, role }),
      });
    },
  },
  incidents: {
    list: () => request<Incident[]>("/api/incidents"),
    get: (id: string) => request<Incident>(`/api/incidents?id=${id}`),
  },
  hospitals: { list: () => request<Hospital[]>("/api/hospital") },
  reports: { list: () => request<Report[]>("/api/reports") },
};
