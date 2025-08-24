"use client";
import Link from "next/link";
import { Brand } from "@/lib/types";

export default function BrandTable({
  brands,
  onDelete,
}: {
  brands: Brand[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="mt-4 rounded border overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">#</th>
            <th className="p-2 border">Marca</th>
            <th className="p-2 border">Titular</th>
            <th className="p-2 border">Estado</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {brands.map((b, i) => (
            <tr key={b.id} className="text-center">
              <td className="p-2 border">{i + 1}</td>
              <td className="p-2 border">{b.name}</td>
              <td className="p-2 border">{b.owner}</td>
              <td className="p-2 border">{b.status}</td>
              <td className="p-2 border">
                <div className="flex items-center justify-center gap-4">
                  <button onClick={() => onDelete(b.id)} className="text-red-600 hover:underline">
                    Eliminar
                  </button>
                  <Link href={`/brands/${b.id}`} className="text-green-600 hover:underline">
                    Actualizar
                  </Link>
                </div>
              </td>
            </tr>
          ))}
          {brands.length === 0 && (
            <tr>
              <td className="p-4 text-center" colSpan={5}>Sin registros</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
