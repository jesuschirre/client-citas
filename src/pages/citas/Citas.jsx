import { useEffect, useState } from "react";
import { FaEdit, FaTrashAlt, FaSave, FaTimes, FaSpinner } from 'react-icons/fa'; 

// Función auxiliar para determinar el color de estado de pago (opcional, para la tabla)
const getEstadoPagoClasses = (estado) => {
    switch (estado) {
        case 'pagado':
            return 'bg-green-800 text-green-300';
        case 'pago incompleto':
            return 'bg-yellow-800 text-yellow-300';
        case 'no pagado':
        default:
            return 'bg-red-800 text-red-300';
    }
};

function Citas() {
    // 1. Estados de carga y datos
    const [citas, setCitas] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Estado para el Modal de Edición
    const [editingCita, setEditingCita] = useState(null); // Contiene el objeto de la cita seleccionada para editar
    
    // Estado que maneja los datos del formulario de edición.
    const [editFormData, setEditFormData] = useState({
        id: null,
        fecha: "",
        hora_inicio: "",
        hora_final: "",
        motivo: "",
        clienteId: "",
        monto_pagar: "",
        monto_pagado: "",
        estado_pago: "no pagado", // Inicialmente no pagado
    });


    // Carga de Datos
    useEffect(() => {
        const fetchCitas = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/citas");
                if (!response.ok) {
                    throw new Error('Error al cargar los datos del servidor.');
                }
                const data = await response.json();
                setCitas(data);
            } catch (err) {
                console.error("Fallo al obtener citas:", err);
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setIsLoading(false);
            }
        };
        fetchCitas();
    }, []);

    // ----------------------------------------------------------------------
    // Lógica del Modal
    // ----------------------------------------------------------------------
    
    // Función: Abre el modal y carga los datos. (Nombre de función corregido)
    const handleOpenModal = (cita) => {
        setEditingCita(cita);
        // Inicializamos el formulario con los datos de la cita
        setEditFormData({
            id: cita.id,
            fecha: cita.fecha,
            hora_inicio: cita.hora_inicio,
            hora_final: cita.hora_final,
            motivo: cita.motivo,
            clienteId: cita.clienteId,
            // Convertir a cadena con dos decimales para los campos number/text del formulario
            monto_pagar: parseFloat(cita.monto_pagar).toFixed(2), 
            monto_pagado: parseFloat(cita.monto_pagado).toFixed(2),
            estado_pago: cita.estado_pago,
        });
    };

    // Cierra el modal
    const handleCloseModal = () => {
        setEditingCita(null);
    };

    // Función: Maneja los cambios en los campos del formulario del modal
    const handleEditChange = (e) => {
        const { name, value } = e.target;
        
        // El formulario SIEMPRE debe modificar editFormData
        setEditFormData({
            ...editFormData,
            [name]: value,
        });
    };

    // ----------------------------------------------------------------------
    // Guardar Edición (PUT) - CON ESTADO AUTOMÁTICO
    // ----------------------------------------------------------------------

    const handleEdit = async (e) => {
        e.preventDefault();
        
        // Convertir a números para las validaciones
        const pagar = parseFloat(editFormData.monto_pagar);
        const pagado = parseFloat(editFormData.monto_pagado);

        // 1. Validación de lógica de negocio (monto_pagado <= monto_pagar)
        if (pagado > pagar) {
            alert("El monto pagado no puede ser mayor que el monto a pagar.");
            return;
        }

        // 2. Lógica para establecer el ESTADO DE PAGO AUTOMÁTICAMENTE
        let nuevoEstadoPago;
        if (pagado >= pagar) {
            nuevoEstadoPago = "pagado";
        } else if (pagado > 0 && pagado < pagar) {
            nuevoEstadoPago = "pago incompleto";
        } else {
            // Incluye caso donde pagado es 0 o negativo
            nuevoEstadoPago = "no pagado";
        }

        // Crear el objeto final a enviar a la API con el estado actualizado
        const dataToSend = { 
            ...editFormData, 
            estado_pago: nuevoEstadoPago,
            // Asegurarse de que los montos se envíen como números (o como strings válidos si la API lo requiere, pero float es mejor para la lógica)
            monto_pagar: pagar,
            monto_pagado: pagado,
        };
        
        try {
            const response = await fetch(`http://localhost:3000/api/citas/${dataToSend.id}`, 
                { 
                    method: 'PUT', 
                    headers: { "Content-Type": "application/json" }, 
                    body: JSON.stringify(dataToSend),
                }
            );
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: "Respuesta de error no JSON." }));
                throw new Error(errorData.message || "Error al actualizar la cita.");
            }
            
            // 3. Actualización del estado local (citas) con el nuevo objeto dataToSend
            setCitas(citas.map(c => 
                c.id === dataToSend.id ? { ...c, ...dataToSend } : c
            ));
            
            alert("✅ Cita actualizada correctamente.");
            handleCloseModal(); 
            
        } catch (error) {
            console.error("Error al guardar edición:", error);
            alert(`❌ Error al guardar la edición: ${error.message}`);
        }
    }

    // --------------------------------------------
    // funcion para eliminar la cita (DELETE)
    // --------------------------------------------
    const handleDelete = async (id) => {
      try {
        if (window.confirm(`¿Estás seguro de eliminar la cita con ID: ${id}?`)) {
        
        const response = await fetch(`http://localhost:3000/api/citas/${id}`, {
          method: "DELETE", // Se utiliza DELETE
        });

        if (!response.ok) { 
            const errorData = await response.json().catch(() => ({ message: "Error al intentar eliminar la cita." }));
            throw new Error(errorData.message || `No se pudo eliminar la cita (ID: ${id}).`);
        }
        
        // Si la eliminación fue exitosa, actualiza el estado
        setCitas(citas.filter(c => c.id !== id));
        alert("✅ Cita eliminada correctamente");
      } 
      }catch (error) {
        console.error("❌ Error en la eliminación:", error);
        alert(`❌ Error al eliminar la cita: ${error.message}`);
      }
    }


    // ----------------------------------------------------------------------
    // RENDERIZADO CONDICIONAL
    // ----------------------------------------------------------------------

    if (isLoading) {
        return <div className="text-white text-center p-8 text-xl bg-gray-950 min-h-screen">Cargando citas... <FaSpinner className="inline-block animate-spin ml-2" /></div>;
    }

    if (error) {
        return <div className="text-red-400 text-center p-8 text-xl bg-gray-950 min-h-screen">❌ Error: {error}</div>;
    }

    if (citas.length === 0) {
        return <div className="text-gray-400 text-center p-8 text-xl bg-gray-950 min-h-screen">No hay citas registradas.</div>;
    }

    // ----------------------------------------------------------------------
    // ESTRUCTURA PRINCIPAL DEL COMPONENTE
    // ----------------------------------------------------------------------

    return (
        <div className="p-4 sm:p-8 bg-gray-950 min-h-screen"> {/* Estilo de fondo principal */}
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                    📅 CITAS 
                </h2>
        
                <div className="overflow-x-auto shadow-2xl rounded-lg border border-gray-800"> {/* Contenedor de la tabla */}
                    <table className="min-w-full divide-y divide-gray-700">
                        
                        {/* Encabezado de la Tabla */}
                        <thead className="bg-gray-800">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Fecha</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Inicio</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Fin</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Motivo</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Monto Pagar</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Pagado</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Estado Pago</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Cliente ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        
                        {/* Cuerpo de la Tabla */}
                        <tbody className="bg-gray-900 divide-y divide-gray-800">
                            {citas.map((cita, index) => (
                                <tr 
                                    key={cita.id} 
                                    className={`hover:bg-gray-700 transition duration-150 ease-in-out ${
                                        index % 2 === 0 ? 'bg-gray-800' : '' // Alternancia de color
                                    }`}
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">{cita.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cita.fecha}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cita.hora_inicio}</td> 
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cita.hora_final}</td> 
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{cita.motivo}</td> 
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-400 font-medium">${parseFloat(cita.monto_pagar).toFixed(2)}</td> 
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400 font-medium">${parseFloat(cita.monto_pagado).toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full uppercase ${getEstadoPagoClasses(cita.estado_pago)}`}>
                                            {cita.estado_pago}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{cita.clienteId}</td>

                                    {/* Celda de Acciones con los iconos */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center space-x-4">
                                            <button 
                                                onClick={() => handleOpenModal(cita)} 
                                                className="text-indigo-400 hover:text-indigo-300 transition duration-150"
                                                title="Editar cita"
                                            >
                                                <FaEdit className="w-5 h-5" />
                                            </button>
                                            
                                            <button
                                                onClick={() => handleDelete(cita.id)} 
                                                className="text-red-400 hover:text-red-300 transition duration-150"
                                                title="Eliminar cita"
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

            {/* ---------------------------------------------------------------------- */}
            {/* MODAL DE EDICIÓN */}
            {/* ---------------------------------------------------------------------- */}
            
            {editingCita && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
                    <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-lg mx-4 border border-gray-700">
                        
                        <div className="flex justify-between items-center pb-3 border-b border-gray-700 mb-6">
                            <h3 className="text-2xl font-bold text-indigo-400">
                                Editar Cita ID: {editingCita.id}
                            </h3>
                            <button 
                                onClick={handleCloseModal}
                                className="text-gray-400 hover:text-white transition"
                                title="Cerrar"
                            >
                                <FaTimes className="w-6 h-6" />
                            </button>
                        </div>
                        
                        {/* FORMULARIO */}
                        <form onSubmit={handleEdit} className="grid grid-cols-2 gap-x-4 gap-y-5">
                            {/* Fecha */}
                            <div className="col-span-1">
                                <label htmlFor="edit-fecha" className="block mb-1 text-sm font-medium text-gray-300">Fecha</label>
                                <input
                                    id="edit-fecha"
                                    type="date"
                                    name="fecha"
                                    value={editFormData.fecha} 
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Hora inicio */}
                            <div className="col-span-1">
                                <label htmlFor="edit-hora_inicio" className="block mb-1 text-sm font-medium text-gray-300">Hora inicio</label>
                                <input
                                    id="edit-hora_inicio"
                                    type="time"
                                    name="hora_inicio"
                                    value={editFormData.hora_inicio}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Hora final */}
                            <div className="col-span-1">
                                <label htmlFor="edit-hora_final" className="block mb-1 text-sm font-medium text-gray-300">Hora final</label>
                                <input
                                    id="edit-hora_final"
                                    type="time"
                                    name="hora_final"
                                    value={editFormData.hora_final}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>
                            
                            {/* Motivo */}
                            <div className="col-span-2">
                                <label htmlFor="edit-motivo" className="block mb-1 text-sm font-medium text-gray-300">Motivo</label>
                                <input
                                    id="edit-motivo"
                                    type="text"
                                    name="motivo"
                                    value={editFormData.motivo}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Monto Pagar */}
                            <div className="col-span-1">
                                <label htmlFor="edit-monto_pagar" className="block mb-1 text-sm font-medium text-gray-300">Monto pagar</label>
                                <input
                                    id="edit-monto_pagar"
                                    type="number"
                                    step="0.01"
                                    name="monto_pagar"
                                    value={editFormData.monto_pagar}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Monto Pagado */}
                            <div className="col-span-1">
                                <label htmlFor="edit-monto_pagado" className="block mb-1 text-sm font-medium text-gray-300">Monto pagado</label>
                                <input
                                    id="edit-monto_pagado"
                                    type="number"
                                    step="0.01"
                                    name="monto_pagado"
                                    value={editFormData.monto_pagado}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* ⚠️ Campo de Estado de Pago (Desactivado/Oculto ya que es automático) ⚠️ */}
                            <div className="col-span-1">
                                <label htmlFor="edit-estado_pago" className="block mb-1 text-sm font-medium text-gray-500">Estado Pago (Automático)</label>
                                <select
                                    id="edit-estado_pago"
                                    name="estado_pago"
                                    value={editFormData.estado_pago}
                                    // Eliminamos el onChange para que no se pueda cambiar manualmente, o lo desactivamos
                                    disabled={true} 
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                                >
                                    <option value="no pagado">No Pagado</option>
                                    <option value="incompleto">Incompleto</option>
                                    <option value="pagado">Pagado</option>
                                </select>
                                <p className="text-xs text-gray-500 mt-1">Se calcula automáticamente al guardar.</p>
                            </div>
                            
                            {/* Cliente ID */}
                            <div className="col-span-1">
                                <label htmlFor="edit-clienteId" className="block mb-1 text-sm font-medium text-gray-300">Cliente ID</label>
                                <input
                                    id="edit-clienteId"
                                    type="number"
                                    name="clienteId"
                                    value={editFormData.clienteId}
                                    onChange={handleEditChange}
                                    className="w-full p-3 rounded-lg bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Botones de acción */}
                            <div className="pt-4 flex justify-end space-x-3 col-span-2">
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
export default Citas;