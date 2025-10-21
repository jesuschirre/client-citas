import { useEffect, useState } from "react";
import { FaEdit, FaTrashAlt } from 'react-icons/fa'; 

function Citas() {
  const [citas, setCitas] = useState ([])

  useEffect(()=>{
      fetch("http://localhost:3000/api/citas")
        .then((res) => res.json())
        .then((data) => setCitas(data))
    }, [])

  return (
    <div className="p-4 sm:p-8 min-h-screen">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
              CITAS 
            </h2>
    
            <div className="shadow-2xl rounded-lg">
              <table className="min-w-full divide-y divide-gray-700">
                
                {/* Encabezado de la Tabla */}
                <thead className="bg-gray-800">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      fecha
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      hora_inicio
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      hora_final
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      motivo
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      monto_pagar
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      monto_pagado
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      estado_pago
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      clienteId
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider">
                      Acciones
                    </th>
                  
                  </tr>
                </thead>
                
                {/* Cuerpo de la Tabla */}
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {citas.map((cita, index) => (
                    <tr 
                      key={cita.id} 
                      // Efecto zebra y hover
                      className={`hover:bg-gray-700 transition duration-150 ease-in-out ${
                        index % 2 === 0 ? 'bg-gray-900' : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                        {cita.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                        {cita.fecha}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200"> 
                        {cita.hora_inicio}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"> 
                        {cita.hora_final}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200"> 
                        {cita.motivo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"> 
                        {cita.monto_pagar}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200"> 
                        {cita.monto_pagado}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"> 
                        {cita.estado_pago}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"> 
                        {cita.clienteId}
                      </td>

                      
                      {/* Celda de Acciones con los iconos */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-4">
                          {/* Icono de Editar */}
                          <button 
                            className="text-indigo-400 hover:text-indigo-300 transition duration-150"
                            title="Editar cliente"
                          >
                            <FaEdit className="w-5 h-5" />
                          </button>
                          
                          {/* Icono de Eliminar */}
                          <button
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

export default Citas;