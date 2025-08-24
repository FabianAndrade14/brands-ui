export type Brand = {
  id: string;
  name: string;
  owner: string;
  class_nice: number;       // entre 1 y 45
  description?: string;     // opcional
  status: "draft" | "filed" | "approved" | "rejected" | string;
};

export type BrandIn = Omit<Brand, "id">;