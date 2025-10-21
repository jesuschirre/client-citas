import Sidebar from "./components/sidebar"
import Home from "./pages/Home"
//Citas 
import NuevaCita from "./pages/citas/NuevaCita"
import Citas from "./pages/citas/citas"
import Nuevo_horario from "./pages/citas/Nuevo_horario"
//ventas
import NuevaVenta from "./pages/ventas/NuevaVenta"
import HistorialVentas from "./pages/ventas/HistorialVentas"
//clientes
import Nuevo_cliente from "./pages/clientes/Nuevo_cliente"
import Clientes from "./pages/clientes/Clientes"

import { Routes, Route } from 'react-router-dom' 

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-70 p-6 flex-1 bg-black min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Citas */}
          <Route path="/citas/nueva" element={<NuevaCita />} />
          <Route path="/citas/historial" element={<Citas />} />
          <Route path="/citas/horario" element={<Nuevo_horario/>} />
          
          {/* clientes */}
          <Route path="/cliente/nuevo" element={<Nuevo_cliente/>} />
          <Route path="/cliente/clientes" element={<Clientes/>} />

          {/* Ventas */}
          <Route path="/venta/nueva" element={<NuevaVenta />} />
          <Route path="/venta/historial" element={<HistorialVentas />} />

        </Routes>
      </main>
    </div>
  )
}

export default App
