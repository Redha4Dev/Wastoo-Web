import api from "@/lib/api";

export interface CenterDashboard {
  recommended_time: number | null;
  accepted_categories: number;
  opening_hours: string | null;
  name: string | null;
  owner_name: string | null;
  address: string;
}

export const centerService = {
  getDashboard: async (): Promise<CenterDashboard> => {
    const { data } = await api.get<CenterDashboard>("/center/dashboard");
    return data;
  },
};
