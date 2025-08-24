"use client";
import { useEffect, useState } from "react";
import { getBrand, updateBrand } from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useParams, useRouter } from "next/navigation";

export default function EditBrandPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState("draft");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const b = await getBrand(id);
      setName(b.name ?? "");
      setOwner(b.owner ?? "");
      setStatus((b.status as string) ?? "draft");
      setLoading(false);
    })();
  }, [id]);

  const handleSave = async () => {
    await updateBrand(id, { name, owner, status });
    router.push("/brands");
  };

  if (loading) return <p className="p-6">Cargando...</p>;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="Servicios / Registro de Marca" />
        <div className="p-6 max-w-xl space-y-3">
          <h2 className="font-semibold">Editar Marca</h2>

          <input
            className="border p-2 w-full rounded"
            placeholder="Marca"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-2 w-full rounded"
            placeholder="Titular"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
          />

          <select
            className="border p-2 w-full rounded"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="draft">Borrador</option>
            <option value="filed">Radicada</option>
            <option value="approved">Aprobada</option>
            <option value="rejected">Rechazada</option>
          </select>

          <div className="flex gap-2">
            <button onClick={() => router.back()} className="bg-gray-200 px-4 py-2 rounded">
              Cancelar
            </button>
            <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded">
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
