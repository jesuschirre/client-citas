import { Link, Outlet } from "react-router-dom";

function NuevaVenta() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gestión de Ventas</h1>

      {/* Submenú */}
      <div className="flex gap-4 mb-6">
        <Link to="historial" className="bg-gray-700 px-4 py-2 rounded hover:bg-blue-600">Historial</Link>
      </div>

      {/* Aquí se mostrarán los submódulos */}
      <Outlet />
    </div>
  );
}

export default NuevaVenta;
