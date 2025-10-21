import { useState } from "react";

export default function Nuevo_horario() {
  const [formData, setFormData] = useState({
    dia: "",
    horaInicio: "",
    horaFin: "",
    fecha: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  console.log(formData.fecha);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/horarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dia_semana: formData.dia,
          hora_inicio: formData.horaInicio,
          hora_fin: formData.horaFin,
          fecha: formData.fecha,
        }),
      });

      if (!response.ok) throw new Error("Error al crear horario");

      const data = await response.json();
      alert(" Horario creado correctamente ");

      // Limpiar formulario
      setFormData({
        dia: "",
        horaInicio: "",
        horaFin: "",
        fecha: "",
      });
    } catch (error) {
      console.error(error);
      alert(" Ocurrió un error al crear el horario o ya se creó uno para el día seleccionado ");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-2xl shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-white">Crear Nuevo Horario</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Campo Fecha */}
        <div>
          <label className="block mb-1 text-gray-300">Fecha</label>
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        {/* Campo Día */}
        <div>
          <label className="block mb-1 text-gray-300">Día</label>
          <select
            name="dia"
            value={formData.dia}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-700 text-white"
            required
          >
            <option value="">Seleccionar día</option>
            <option value="Lunes">Lunes</option>
            <option value="Martes">Martes</option>
            <option value="Miércoles">Miércoles</option>
            <option value="Jueves">Jueves</option>
            <option value="Viernes">Viernes</option>
            <option value="Sábado">Sábado</option>
            <option value="Domingo">Domingo</option>
          </select>
        </div>

        {/* Hora de inicio */}
        <div>
          <label className="block mb-1 text-gray-300">Hora de inicio</label>
          <input
            type="time"
            name="horaInicio"
            value={formData.horaInicio}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        {/* Hora de fin */}
        <div>
          <label className="block mb-1 text-gray-300">Hora de fin</label>
          <input
            type="time"
            name="horaFin"
            value={formData.horaFin}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Guardar Horario
        </button>
      </form>
    </div>
  );
}