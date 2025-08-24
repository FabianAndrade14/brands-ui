import axios from "axios";
import { Brand, BrandIn } from "./types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
});

export async function listBrands(): Promise<Brand[]> {
  const { data } = await api.get("/brands");
  return data;
}

export async function getBrand(id: string): Promise<Brand> {
  const { data } = await api.get(`/brands/${id}`);
  return data;
}

export async function createBrand(payload: Partial<BrandIn>): Promise<Brand> {
  const body = {
    status: "draft", // por mockup; ajusta si tu backend exige otro estado
    ...payload,
  };
  const { data } = await api.post("/brands", body);
  return data;
}

export async function updateBrand(id: string, payload: Partial<BrandIn>): Promise<Brand> {
  const { data } = await api.patch(`/brands/${id}`, payload);
  return data;
}

export async function deleteBrand(id: string): Promise<void> {
  await api.delete(`/brands/${id}`);
}
