import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar title="Panel" />
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Bienvenido</h2>
          <Link href="/brands" className="bg-red-500 text-white px-4 py-2 rounded">
            Ir a Registro de Marca
          </Link>
        </div>
      </div>
    </div>
  );
}
