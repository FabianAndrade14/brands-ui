"use client";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-60 h-screen bg-gray-100 p-4 flex flex-col gap-4">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <nav className="flex flex-col gap-2">
        <Link href="/" className="font-semibold">Panel</Link>
        <span className="text-gray-500">Servicios</span>
        <Link href="/brands" className="bg-red-300 rounded p-2">Registro de Marca</Link>
      </nav>
    </aside>
  );
}
