import { useState } from 'react'

export default function Nuevo_cliente() {
  // Estado para los datos del formulario
  const [clienteData, setClienteData] = useState({
    nombre: "",
    telefono: "",
    email: ""
  });

  // Estado para manejar si la petición está en curso
  const [isLoading, setIsLoading] = useState(false);

  // Estado para manejar mensajes de error específicos
  const [errorTelefono, setErrorTelefono] = useState("");

  const handleClienteChange = (e) => {
    const { name, value } = e.target;

    // Lógica para restringir el input de teléfono solo a dígitos
    if (name === 'telefono') {
      const sanitizedValue = value.replace(/[^0-9]/g, ''); // Elimina cualquier cosa que no sea un dígito
      setClienteData({
        ...clienteData,
        [name]: sanitizedValue.substring(0, 9), // Limita la longitud a 9 y usa solo dígitos
      });
      // Limpia el error de teléfono cuando el usuario está escribiendo
      if (errorTelefono && sanitizedValue.length === 9) {
        setErrorTelefono("");
      }
    } else {
      setClienteData({
        ...clienteData,
        [name]: value,
      });
    }
  };

  const handleClienteSubmit = async (e) => {
    e.preventDefault();
    setErrorTelefono(""); // Reiniciar el error antes de la validación

    // Validar la longitud final del teléfono
    if (clienteData.telefono.length !== 9) {
      setErrorTelefono("El número de teléfono debe tener exactamente 9 dígitos.");
      return;
    }

    setIsLoading(true); // Iniciar la carga
    
    try {
      const response = await fetch("http://localhost:3000/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clienteData),
      });

      if (!response.ok) {
        // Mejor manejo de errores desde el backend si es posible
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al registrar el cliente");
      }

      const data = await response.json();
      alert("✅ Cliente registrado correctamente");
      console.log("Cliente creado:", data);

      // Limpiar el formulario
      setClienteData({ nombre: "", telefono: "", email: "" });
    } catch (error) {
      console.error(error);
      alert(`❌ Error al registrar el cliente: ${error.message}`);
    } finally {
      setIsLoading(false); // Finalizar la carga
    }
  };

  return (
    // Contenedor principal con fondo para modo oscuro
    <div className="min-h-screen bg-gray-950 flex items-start pt-16 justify-center"> 
      <div className="w-full max-w-md mx-auto text-white">

        {/* Tarjeta de Formulario con diseño moderno */}
        <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl border border-gray-800">
          <h2 className="text-3xl font-extrabold mb-6 text-center text-indigo-400 border-b border-gray-700 pb-3">
            ✨ Nuevo Cliente
          </h2>

          <form onSubmit={handleClienteSubmit} className="flex flex-col gap-6">
            
            {/* Campo Nombre */}
            <div>
              <label htmlFor="nombre" className="block mb-2 text-sm font-medium text-gray-300">
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                value={clienteData.nombre}
                onChange={handleClienteChange}
                // Estilos de input mejorados: fondo más oscuro, foco con color, sombra interior
                className="w-full p-3 rounded-xl bg-gray-700/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 shadow-inner"
                placeholder="Ejemplo: Juan Pérez"
                maxLength={100}
                required
              />
            </div>

            {/* Campo Teléfono */}
            <div>
              <label htmlFor="telefono" className="block mb-2 text-sm font-medium text-gray-300">
                Teléfono (9 dígitos)
              </label>
              <input
                id="telefono"
                type="tel" 
                name="telefono"
                value={clienteData.telefono}
                onChange={handleClienteChange}
                // Clase condicional para el borde de error
                className={`w-full p-3 rounded-xl bg-gray-700/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition duration-200 shadow-inner ${
                    errorTelefono 
                      ? 'border-2 border-red-500 focus:ring-red-500' 
                      : 'border-transparent focus:ring-indigo-500'
                }`}
                placeholder="Ejemplo: 987654321"
                pattern="\d{9}"
                maxLength={9}
                required
                autoComplete="off" 
              />
              {/* Mostrar el mensaje de error del teléfono */}
              {errorTelefono && (
                  <p className="text-red-400 text-xs mt-2 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {errorTelefono}
                  </p>
              )}
            </div>

            {/* Campo Email */}
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">
                Email (Opcional)
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={clienteData.email}
                onChange={handleClienteChange}
                className="w-full p-3 rounded-xl bg-gray-700/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 shadow-inner"
                placeholder="Ejemplo: cliente@correo.com"
                maxLength={100}
              />
            </div>

            {/* Botón de Envío con estilo gradiente y sombra */}
            <button
              type="submit"
              className={`mt-6 w-full py-3 rounded-xl font-bold text-lg shadow-lg transition transform duration-200 
                ${
                  isLoading 
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed shadow-none' 
                    : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 shadow-green-500/30 hover:scale-[1.01]'
                } text-white`}
              disabled={isLoading}
            >
              {isLoading ? 'Guardando...' : 'Guardar Cliente'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}