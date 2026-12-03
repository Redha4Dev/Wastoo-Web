import api from "@/lib/api";

export interface CenterDashboard {
  recommended_time: number | null;
  accepted_categories: number;
  opening_hours: string | null;
  name: string | null;
  owner_name: string | null;
  address: string;
}

export type WasteCategory =
  | "PLASTIC"
  | "GLASS"
  | "PAPER"
  | "METAL"
  | "ORGANIC"
  | "TEXTILE"
  | "HAZARDOUS"
  | "MIXED";

export interface CenterCategoryPrice {
  id: number;
  center_id: number;
  category: WasteCategory;
  price: number;
  created_at: string;
  update_at: string | null;
  deleted_at: string | null;
}

export const centerService = {
  getDashboard: async (): Promise<CenterDashboard> => {
    const { data } = await api.get<CenterDashboard>("/center/dashboard");
    return data;
  },

  getCategoryPrices: async (): Promise<CenterCategoryPrice[]> => {
    const { data } = await api.get<CenterCategoryPrice[]>("/center/categories");
    return data;
  },

  addCategoryPrice: async (
    category: WasteCategory,
    price: number,
  ): Promise<CenterCategoryPrice> => {
    const { data } = await api.post<CenterCategoryPrice>(
      "/center/categoryPrice",
      { category, price },
    );
    return data;
  },

  updateCategoryPrice: async (
    id: number,
    price: number,
  ): Promise<CenterCategoryPrice> => {
    const { data } = await api.patch<CenterCategoryPrice>(
      `/center/category/${id}`,
      { price },
    );
    return data;
  },

  deleteCategoryPrice: async (id: number): Promise<void> => {
    await api.delete(`/center/category/${id}`);
  },
};
