import { useState } from "react";

export default function NuevaCita() {
  // ======== FORMULARIO CLIENTE ========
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

  // ======== FORMULARIO CITA ========
  const [citaData, setCitaData] = useState({
    fecha: "",
    hora_inicio: "",
    hora_final: "",
    motivo: "",
    clienteId: "",
    monto_pagar: "",
    monto_pagado: "",
    estado_pago: "no pagado"
  });

  const handleCitaChange = (e) => {
    setCitaData({
      ...citaData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCitaSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/citas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(citaData),
      });

      if (!response.ok) throw new Error("Error al registrar la cita");

      const data = await response.json();
      alert("✅ Cita registrada correctamente");
      console.log("Cita creada:", data);

      setCitaData({
        fecha: "",
        hora_inicio: "",
        hora_final: "",
        motivo: "",
        clienteId: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Ocurrió un error al registrar la cita");
    }
  };

  return (
    <div className="max-w-md mx-auto text-white">
      {/* ---------- FORMULARIO CLIENTE ---------- */}
      <div className="bg-gray-800 p-6 rounded-2xl shadow-md mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Registrar Nuevo Cliente
        </h2>

        <form onSubmit={handleClienteSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 text-gray-300">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={clienteData.nombre}
              onChange={handleClienteChange}
              className="w-full p-2 rounded bg-gray-700 text-white"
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
              className="w-full p-2 rounded bg-gray-700 text-white"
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
              className="w-full p-2 rounded bg-gray-700 text-white"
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
      <div className="bg-gray-800 p-6 rounded-2xl shadow-md mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Registrar Nueva Cita
        </h2>

        <form onSubmit={handleCitaSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 text-gray-300">Fecha</label>
            <input
              type="date" // <--- Change made here
              name="fecha"
              value={citaData.fecha}
              onChange={handleCitaChange}
              className="w-full p-2 rounded bg-gray-700 text-white"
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
              className="w-full p-2 rounded bg-gray-700 text-white"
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
              className="w-full p-2 rounded bg-gray-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Motivo</label>
            <textarea
              name="motivo"
              value={citaData.motivo}
              onChange={handleCitaChange}
              className="w-full p-2 rounded bg-gray-700 text-white"
              placeholder="Ejemplo: Consulta médica"
              maxLength={200}
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Monto a Pagar</label>
            <input
              type="number"
              name="monto_pagar"
              value={citaData.monto_pagar}
              onChange={handleCitaChange}
              className="w-full p-2 rounded bg-gray-700 text-white"
              placeholder="Ejemplo: 20"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Monto Pagado</label>
            <input
              type="number"
              name="monto_pagado"
              value={citaData.monto_pagado }
              onChange={handleCitaChange}
              className="w-full p-2 rounded bg-gray-700 text-white"
              placeholder="Ejemplo: 19"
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
              className="w-full p-2 rounded bg-gray-700 text-white"
              placeholder="Ejemplo: 1"
              required
            />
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