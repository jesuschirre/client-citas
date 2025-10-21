import { useEffect, useState } from "react";
// Importamos dos iconos modernos de la librería 'react-icons/fa' (Font Awesome)
import { FaEdit, FaTrashAlt } from 'react-icons/fa'; 

export default function Clientes() {
  // Estado para manejar los datos de los clientes desde la API
  const [clientes, setClientes] = useState([]);
  // Estado para manejar si la carga está en progreso
  const [isLoading, setIsLoading] = useState(true);
  // Estado para manejar errores en la carga
  const [error, setError] = useState(null);

  // NOTA: Se ha eliminado el 'datosClientes' estático para usar solo el estado.

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/clientes");
        if (!response.ok) {
          throw new Error('Error al cargar los datos del servidor.');
        }
        const data = await response.json();
        setClientes(data);
      } catch (err) {
        console.error("Fallo al obtener clientes:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchClientes();
  }, []);

  // Funciones placeholder para las acciones (deberás implementar la lógica real)
  const handleEdit = (id) => {
    alert(`Editar cliente con ID: ${id}`);
    // Lógica para navegar al formulario de edición o abrir un modal
  };

  const handleDelete = (id) => {
    if (window.confirm(`¿Estás seguro de eliminar al cliente con ID: ${id}?`)) {
      alert(`Eliminando cliente con ID: ${id}`);
      // Lógica para realizar la petición DELETE a la API
    }
  };

  // Manejo de estados de carga y error en la UI
  if (isLoading) {
    return <div className="text-white text-center p-8 text-xl">Cargando clientes...</div>;
  }

  if (error) {
    return <div className="text-red-400 text-center p-8 text-xl">❌ Error: {error}</div>;
  }

  if (clientes.length === 0) {
    return <div className="text-gray-400 text-center p-8 text-xl">No hay clientes registrados.</div>;
  }

  return (
    <div className="p-4 sm:p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
          CLIENTES 
        </h2>

        <div className="overflow-x-auto shadow-2xl rounded-lg">
          <table className="min-w-full divide-y divide-gray-700">
            
            {/* Encabezado de la Tabla */}
            <thead className="bg-gray-800">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                  ID
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                  Nombre
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                  Teléfono
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                  Correo
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            
            {/* Cuerpo de la Tabla */}
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {clientes.map((cliente, index) => (
                <tr 
                  key={cliente.id} 
                  // Efecto zebra y hover
                  className={`hover:bg-gray-700 transition duration-150 ease-in-out ${
                    index % 2 === 0 ? 'bg-gray-900' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                    {cliente.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {cliente.nombre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200"> 
                    {cliente.telefono}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"> 
                    {cliente.email}
                  </td>
                  
                  {/* Celda de Acciones con los iconos */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-4">
                      {/* Icono de Editar */}
                      <button 
                        onClick={() => handleEdit(cliente.id)}
                        className="text-indigo-400 hover:text-indigo-300 transition duration-150"
                        title="Editar cliente"
                      >
                        <FaEdit className="w-5 h-5" />
                      </button>
                      
                      {/* Icono de Eliminar */}
                      <button
                        onClick={() => handleDelete(cliente.id)}
                        className="text-red-400 hover:text-red-300 transition duration-150"
                        title="Eliminar cliente"
                      >
                        <FaTrashAlt className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}