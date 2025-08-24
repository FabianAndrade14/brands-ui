"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import BrandTable from "@/components/BrandTable";
import Link from "next/link";
import { deleteBrand, listBrands } from "@/lib/api";

export default function BrandsPage() {
  const qc = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["brands"],
    queryFn: listBrands,
  });

  const remove = useMutation({
    mutationFn: deleteBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["brands"] }),
  });

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="Servicios / Registro de Marca" />
        <div className="p-6">
          <div className="mb-4">
            <Link href="/brands/create" className="bg-red-500 text-white px-4 py-2 rounded">
              Nuevo Registro
            </Link>
          </div>

          {isLoading && <p>Cargando...</p>}
          {isError && <p className="text-red-600">Error cargando marcas.</p>}
          {data && <BrandTable brands={data} onDelete={(id) => remove.mutate(id)} />}
        </div>
      </div>
    </div>
  );
}
