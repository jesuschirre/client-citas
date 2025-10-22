import { useEffect, useState } from "react";
// Importamos los iconos
import { FaEdit, FaTrashAlt, FaSave, FaTimes } from 'react-icons/fa'; // Se añade FaSave y FaTimes

// Componente principal
export default function Clientes() {
  // Estados de carga y datos
  const [clientes, setClientes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // ESTADO PARA EL MODAL DE EDICIÓN
  // Guarda el cliente que se está editando (o null si el modal está cerrado)
  const [editingClient, setEditingClient] = useState(null);
  
  // Estado para manejar los datos del formulario de edición dentro del modal
  const [editFormData, setEditFormData] = useState({
    id: null,
    nombre: "",
    telefono: "",
    email: "",
  });

  // Función de carga inicial (sin cambios)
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

  // LÓGICA DE EDICIÓN

  // 1. Abre el modal y carga los datos del cliente
  const handleEdit = (cliente) => {
    setEditingClient(cliente);
    setEditFormData({
      id: cliente.id,
      nombre: cliente.nombre,
      telefono: cliente.telefono,
      email: cliente.email || "", // Asegura que no sea null si el email es opcional
    });
  };
  
  // 2. Cierra el modal
  const handleCloseModal = () => {
    setEditingClient(null);
  };
  
  // 3. Maneja los cambios en los campos del formulario del modal
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    // Lógica de sanitización para el teléfono (solo dígitos, máximo 9)
    if (name === 'telefono') {
        updatedValue = value.replace(/[^0-9]/g, '').substring(0, 9);
    }

    setEditFormData({
      ...editFormData,
      [name]: updatedValue,
    });
  };

  // 4. Guarda los cambios
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (editFormData.telefono.length !== 9) {
        alert("El teléfono debe tener exactamente 9 dígitos.");
        return;
    }
    // Aquí iría la lógica de la llamada PUT a la API
    try {
        // Simulación de llamada a API
        const response = await fetch(`http://localhost:3000/api/clientes/${editFormData.id}`, 
            { method: 'PUT', 
              headers: { "Content-Type": "application/json" }, 
              body: JSON.stringify(editFormData),
            });

            if (!response.ok) throw new Error("Error al actualizar al cliente");
        // Actualización en el estado local para simular el cambio inmediato
        setClientes(clientes.map(c => 
            c.id === editFormData.id ? { ...c, ...editFormData } : c
        ));

        alert(`✅ Cliente ${editFormData.nombre} actualizado (ID: ${editFormData.id})`);
        handleCloseModal(); // Cierra el modal después de guardar
    } catch (error) {
        console.error("Error al guardar edición:", error);
        alert("❌ Error al guardar la edición.");
    }
  };

  // Función corregida para Eliminar
const handleDelete = async (id) => {
    try {
      if (window.confirm(`¿Estás seguro de eliminar al cliente con ID: ${id}?`)) {
        // Opcional: puedes eliminar este alert para una UX más fluida
        // alert(`Eliminando cliente con ID: ${id}`); 
        
        const response = await fetch(`http://localhost:3000/api/clientes/${id}`, {
          method: "DELETE", // Se utiliza DELETE, no "delete"
          // NO necesitas body ni Content-Type para una solicitud DELETE simple que usa el ID en la URL
          // headers: { "Content-Type": "application/json" }, 
          // body: JSON.stringify(id), 
        });

        if (!response.ok) {
          // Mejor manejo de errores: intentar leer un mensaje del servidor si es posible
          const errorText = await response.text();
          throw new Error(`Error ${response.status}: ${errorText || "Error al eliminar al cliente"}`);
        }

        // Si la eliminación fue exitosa (response.ok es true), actualiza el estado
        setClientes(clientes.filter(c => c.id !== id));
        alert("✅ Cliente eliminado correctamente");
      }
    } catch (error) {
      console.error("❌ Error en la eliminación:", error);
      alert(`❌ Error al eliminar el cliente: ${error.message}`);
    }
  };

  // RENDERIZADO CONDICIONAL

  if (isLoading) {
    return <div className="text-white text-center p-8 text-xl bg-gray-900 min-h-screen">Cargando clientes...</div>;
  }

  if (error) {
    return <div className="text-red-400 text-center p-8 text-xl bg-gray-900 min-h-screen">❌ Error: {error}</div>;
  }

  if (clientes.length === 0) {
    return <div className="text-gray-400 text-center p-8 text-xl bg-gray-900 min-h-screen">No hay clientes registrados.</div>;
  }

  // ESTRUCTURA PRINCIPAL DEL COMPONENTE

  return (
    <div className="p-4 sm:p-8 bg-gray-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
          CLIENTES
        </h2>

        {/* TABLA DE CLIENTES */}
        <div className="overflow-x-auto shadow-2xl rounded-lg">
          <table className="min-w-full divide-y divide-gray-700">
            
            <thead className="bg-gray-800">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Nombre</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Teléfono</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Correo</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {clientes.map((cliente, index) => (
                <tr 
                  key={cliente.id} 
                  className={`hover:bg-gray-700 transition duration-150 ease-in-out ${
                    index % 2 === 0 ? 'bg-gray-900' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{cliente.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cliente.nombre}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cliente.telefono}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cliente.email}</td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-4">
                      {/* LLAMADA A LA FUNCIÓN DE EDICIÓN CON EL OBJETO CLIENTE */}
                      <button 
                        onClick={() => handleEdit(cliente)} 
                        className="text-indigo-400 hover:text-indigo-300 transition duration-150"
                        title="Editar cliente"
                      >
                        <FaEdit className="w-5 h-5" />
                      </button>
                      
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

      {/* MODAL DE EDICIÓN */}
     
      
      {editingClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-lg mx-4 border border-gray-700">
            
            <div className="flex justify-between items-center pb-3 border-b border-gray-700 mb-6">
                <h3 className="text-2xl font-bold text-indigo-400">
                    Editar Cliente: {editingClient.nombre}
                </h3>
                <button 
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-white transition"
                    title="Cerrar"
                >
                    <FaTimes className="w-6 h-6" />
                </button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="space-y-5">
                {/* Campo Nombre */}
                <div>
                    <label htmlFor="edit-nombre" className="block mb-1 text-sm font-medium text-gray-300">Nombre</label>
                    <input
                        id="edit-nombre"
                        type="text"
                        name="nombre"
                        value={editFormData.nombre}
                        onChange={handleEditChange}
                        className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                    />
                </div>
                
                {/* Campo Teléfono */}
                <div>
                    <label htmlFor="edit-telefono" className="block mb-1 text-sm font-medium text-gray-300">Teléfono (9 dígitos)</label>
                    <input
                        id="edit-telefono"
                        type="tel"
                        name="telefono"
                        value={editFormData.telefono}
                        onChange={handleEditChange}
                        className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        maxLength={9}
                        required
                    />
                </div>
                
                {/* Campo Email */}
                <div>
                    <label htmlFor="edit-email" className="block mb-1 text-sm font-medium text-gray-300">Email</label>
                    <input
                        id="edit-email"
                        type="email"
                        name="email"
                        value={editFormData.email}
                        onChange={handleEditChange}
                        className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div className="pt-4 flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={handleCloseModal}
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-white font-semibold transition"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 flex items-center bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold transition"
                    >
                        <FaSave className="mr-2 w-4 h-4" /> Guardar Cambios
                    </button>
                </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}