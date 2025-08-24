"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Stepper from "@/components/Stepper";
import { createBrand } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";

export default function CreateBrandPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [classnice, setClassNice] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const next = () => setStep((s) => Math.min(3, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleCreate = async () => {
    // Enviamos mínimos del mockup y valores por defecto compatibles con el backend
    await createBrand({
      name,
      owner,
      status: "draft",
      class_nice: 1,
      description: "",
    });
    router.push("/brands");
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="Servicios / Registro de Marca" />
        <div className="p-6">
          <Stepper step={step} />

          {step === 1 && (
            <div className="max-w-xl">
              <h2 className="font-semibold mb-2">Información de la Marca</h2>
              <input
                className="border p-2 w-full rounded"
                placeholder="Marca a Registrar"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="flex justify-end mt-4">
                <button onClick={next} className="bg-red-500 text-white px-4 py-2 rounded">
                  Continuar --&gt;
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="max-w-xl">
              <h2 className="font-semibold mb-2">Información del Titular</h2>
              <input
                className="border p-2 w-full rounded"
                placeholder="Titular de la marca"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
              />
              <input
                type="number"  
                className="border p-2 w-full rounded"
                placeholder="Clasificación"
                value={classnice}
                onChange={(e) => setClassNice(e.target.value)}
              />
              <input
                className="border p-2 w-full rounded"
                placeholder="Descripción"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex justify-between mt-4">
                <button onClick={prev} className="bg-red-500 text-white px-4 py-2 rounded">
                  Atrás
                </button>
                <button onClick={next} className="bg-red-500 text-white px-4 py-2 rounded">
                  Continuar --&gt;
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-xl">
              <h2 className="font-semibold mb-2">Resumen</h2>
              <div className="space-y-2">
                <input className="border p-2 w-full bg-gray-100 rounded" value={name} readOnly />
                <input className="border p-2 w-full bg-gray-100 rounded" value={owner} readOnly />
                <input className="border p-2 w-full bg-gray-100 rounded" value={classnice} readOnly />
                <input className="border p-2 w-full bg-gray-100 rounded" value={description} readOnly />

              </div>
              <div className="flex justify-between mt-4">
                <button onClick={prev} className="bg-red-500 text-white px-4 py-2 rounded">
                  Atrás
                </button>
                <button onClick={handleCreate} className="bg-red-500 text-white px-4 py-2 rounded">
                  Crear
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
