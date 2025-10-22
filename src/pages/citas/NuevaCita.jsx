import { useState } from "react";
// Se importa FaUser, FaCalendarAlt para completar los iconos usados en el JSX (aunque no estaban en el código original, estaban en mi respuesta anterior)
import { FaUser, FaCalendarAlt } from 'react-icons/fa'; 

// Función auxiliar para determinar el estado de pago
const calculateEstadoPago = (montoPagar, montoPagado) => {
    // Convertir a números flotantes. Si son cadenas vacías, usar 0.
    const pagar = parseFloat(montoPagar) || 0;
    const pagado = parseFloat(montoPagado) || 0;

    if (pagado === 0) {
        return "no pagado";
    } else if (pagado < pagar) {
        return "pago incompleto";
    } else if (pagado >= pagar) {
        // Usamos '>=' para ser seguros, aunque en teoría debería ser '==='
        return "pagado";
    }
    return "no pagado"; // Fallback seguro
};

export default function NuevaCita() {
    // ======== FORMULARIO CLIENTE (sin cambios) ========
    const [clienteData, setClienteData] = useState({
        nombre: "",
        telefono: "",
        email: ""
    });

    const handleClienteChange = (e) => {
        setClienteData({
            ...clienteData,
            [e.target.name]: e.target.value,
        });
    };

    const handleClienteSubmit = async (e) => {
        e.preventDefault();

        if (clienteData.telefono.length !== 9) {
            alert("El teléfono debe tener 9 dígitos");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/clientes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(clienteData),
            });

            if (!response.ok) throw new Error("Error al registrar el cliente");

            const data = await response.json();
            alert("✅ Cliente registrado correctamente");
            console.log("Cliente creado:", data);

            setClienteData({ nombre: "", telefono: "", email: "" });
        } catch (error) {
            console.error(error);
            alert("❌ Error al registrar el cliente");
        }
    };
    // --------------------------------------------------

    // ======== FORMULARIO CITA ========
    const [citaData, setCitaData] = useState({
        fecha: "",
        hora_inicio: "",
        hora_final: "",
        motivo: "",
        clienteId: "",
        monto_pagar: "",
        monto_pagado: "",
        estado_pago: "no pagado" // Valor inicial, será calculado antes de enviar
    });

    // Función MODIFICADA para corregir la declaración de variables dentro
    const handleCitaChange = (e) => {
        const { name, value } = e.target;
        
        let newCitaData = {
            ...citaData,
            [name]: value,
        };

        // Si se cambia el monto a pagar o el monto pagado, recalcular el estado y validar
        if (name === 'monto_pagar' || name === 'monto_pagado') {
            
            // Declaración de variables corregida para usar el valor actualizado (value) o el valor del estado (citaData)
            const montoPagar = parseFloat(name === 'monto_pagar' ? value : citaData.monto_pagar) || 0;
            let montoPagado = parseFloat(name === 'monto_pagado' ? value : citaData.monto_pagado) || 0;

            // 2. LÓGICA DE PREVENCIÓN DE SOBREPAGO 
            if (name === 'monto_pagado' && montoPagado > montoPagar && montoPagar > 0) {
                // Si el monto pagado excede el monto a pagar, forzamos que sea igual al monto a pagar
                montoPagado = montoPagar;
                alert(`⚠️ El monto pagado se ajustó a $${montoPagar.toFixed(2)} (Monto a Pagar).`);
                
                // Actualizamos el objeto temporal con el valor ajustado
                newCitaData = {
                    ...newCitaData,
                    [name]: montoPagado.toFixed(2).toString(), // Guardamos el valor ajustado
                };
            }
            
            // 3. Recalcula el estado de pago (usa los montos, posiblemente ajustados)
            const nuevoEstadoPago = calculateEstadoPago(montoPagar, montoPagado);

            newCitaData = {
                ...newCitaData,
                estado_pago: nuevoEstadoPago,
            };
        }

        setCitaData(newCitaData);
    };

    const handleCitaSubmit = async (e) => {
        e.preventDefault();

        // VALIDACIÓN CLAVE: Monto Pagado NO debe ser mayor al Monto a Pagar
        const montoPagar = parseFloat(citaData.monto_pagar) || 0;
        const montoPagado = parseFloat(citaData.monto_pagado) || 0;

        if (montoPagado > montoPagar) {
            alert("❌ El Monto Pagado no puede ser mayor que el Monto a Pagar.");
            return;
        }

        // El estado_pago ya se calculó en handleCitaChange, pero lo incluimos explícitamente en el body
        const finalCitaData = {
            ...citaData,
            estado_pago: calculateEstadoPago(montoPagar, montoPagado),
            // Asegura que los montos sean numéricos y no strings vacíos
            monto_pagar: montoPagar,
            monto_pagado: montoPagado,
        }

        try {
            const response = await fetch("http://localhost:3000/api/citas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(finalCitaData),
            });

            if (!response.ok) throw new Error("Error al registrar la cita");

            const data = await response.json();
            alert(`✅ Cita registrada. Estado de pago: ${finalCitaData.estado_pago.toUpperCase()}`);
            console.log("Cita creada:", data);

            // Restablecer el formulario
            setCitaData({
                fecha: "",
                hora_inicio: "",
                hora_final: "",
                motivo: "",
                clienteId: "",
                monto_pagar: "",
                monto_pagado: "",
                estado_pago: "no pagado",
            });
        } catch (error) {
            console.error(error);
            alert("❌ Ocurrió un error al registrar la cita");
        }
    };

    // Estilos para el campo de estado de pago (añadidos para que el JSX funcione correctamente con las clases)
    const estadoPagoClasses = {
        'pagado': 'bg-green-700/50 text-green-300 border-green-500',
        'incompleto': 'bg-yellow-700/50 text-yellow-300 border-yellow-500',
        'no pagado': 'bg-red-700/50 text-red-300 border-red-500'
    };

    return (
        <div className="max-w-md mx-auto text-white p-4 bg-gray-950 min-h-screen">
            {/* ---------- FORMULARIO CLIENTE ---------- */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-xl mt-6 border border-gray-700">
                <h2 className="text-2xl font-bold mb-4 text-center text-green-400 flex items-center justify-center">
                    <FaUser className="mr-2"/> Registrar Nuevo Cliente
                </h2>

                <form onSubmit={handleClienteSubmit} className="flex flex-col gap-4">
                    {/* Campos de cliente */}
                    <div>
                        <label className="block mb-1 text-gray-300">Nombre</label>
                        <input
                            type="text"
                            name="nombre"
                            value={clienteData.nombre}
                            onChange={handleClienteChange}
                            className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500 focus:bg-gray-700/80"
                            placeholder="Ejemplo: Juan Pérez"
                            maxLength={100}
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-gray-300">Teléfono</label>
                        <input
                            type="text"
                            name="telefono"
                            value={clienteData.telefono}
                            onChange={handleClienteChange}
                            className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500 focus:bg-gray-700/80"
                            placeholder="Ejemplo: 987654321"
                            maxLength={9}
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-gray-300">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={clienteData.email}
                            onChange={handleClienteChange}
                            className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-green-500 focus:bg-gray-700/80"
                            placeholder="Ejemplo: cliente@correo.com"
                            maxLength={100}
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Guardar Cliente
                    </button>
                </form>
            </div>

            {/* ---------- FORMULARIO CITA ---------- */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-xl mt-10 border border-gray-700">
                <h2 className="text-2xl font-bold mb-4 text-center text-blue-400 flex items-center justify-center">
                    <FaCalendarAlt className="mr-2"/> Registrar Nueva Cita
                </h2>

                <form onSubmit={handleCitaSubmit} className="flex flex-col gap-4">
                    {/* Campos de Fecha y Hora */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-gray-300">Fecha</label>
                            <input
                                type="date"
                                name="fecha"
                                value={citaData.fecha}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-300">Hora de inicio</label>
                            <input
                                type="time"
                                name="hora_inicio"
                                value={citaData.hora_inicio}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-300">Hora final</label>
                            <input
                                type="time"
                                name="hora_final"
                                value={citaData.hora_final}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                required
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-300">ID del Cliente</label>
                            <input
                                type="number"
                                name="clienteId"
                                value={citaData.clienteId}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                placeholder="Ejemplo: 1"
                                required
                            />
                        </div>
                    </div>

                    {/* Motivo */}
                    <div>
                        <label className="block mb-1 text-gray-300">Motivo</label>
                        <textarea
                            name="motivo"
                            value={citaData.motivo}
                            onChange={handleCitaChange}
                            className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                            placeholder="Ejemplo: Consulta médica"
                            maxLength={200}
                        />
                    </div>

                    {/* Montos y Estado de Pago */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-gray-300">Monto a Pagar ($)</label>
                            <input
                                type="number"
                                step="0.01" // Permite decimales
                                name="monto_pagar"
                                value={citaData.monto_pagar}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                placeholder="Ejemplo: 20.00"
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-300">Monto Pagado ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                name="monto_pagado"
                                value={citaData.monto_pagado}
                                onChange={handleCitaChange}
                                className="w-full p-2 rounded bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:bg-gray-700/80"
                                placeholder="Ejemplo: 19.00"
                                required
                            />
                        </div>

                        {/* Campo de solo lectura para el Estado de Pago */}
                        <div className="col-span-2">
                            <label className="block mb-1 text-gray-300">Estado de Pago (Automático)</label>
                            <div className={`w-full p-2 rounded font-semibold text-center border-2 
                                ${estadoPagoClasses[citaData.estado_pago]}`}>
                                {citaData.estado_pago.toUpperCase()}
                            </div>
                            <input type="hidden" name="estado_pago" value={citaData.estado_pago} />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Guardar Cita
                    </button>
                </form>
            </div>
        </div>
    );
}