import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  PlusCircleIcon,
  HomeIcon,
  Square3Stack3DIcon,
  UserGroupIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@heroicons/react/16/solid";

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const navItems = [
    { path: "/", label: "Inicio", icon: <HomeIcon className="w-6 h-6" /> },
    {
      label: "Ventas",
      icon: <PlusCircleIcon className="w-6 h-6" />,
      children: [
        { path: "/ventas/nueva", label: "Nueva Venta" },
        { path: "/ventas/historial", label: "Historial de Ventas" },
      ],
    },
    {
      label: "Citas",
      icon: <Square3Stack3DIcon className="w-6 h-6" />,
      children: [
        { path: "/citas/nueva", label: "Nueva Cita" },
        { path: "/citas/historial", label: "Lista de Citas" },
        { path: "/citas/horario", label: "Nuevo Horario" }
      ],
    },
    {
      label: "Clientes",
      icon: <UserGroupIcon className="w-6 h-6" />,
      children: [
        {path: "/cliente/nuevo", label: "Nuevo cliente"},
        {path: "/cliente/clientes", label: "Clientes"}
      ]
    }
  ];

  const toggleMenu = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <div className="font-mono w-70 min-h-screen bg-[#232323] text-white fixed">
      <div className="p-4 text-2xl font-bold border-gray-700 text-center my-10">
        Sismet
      </div>

      <nav className="flex flex-col p-4 gap-3">
        {navItems.map((item) => (
          <div key={item.label}>
            {item.children ? (
              <>
                {/* Botón principal con desplegable */}
                <button
                  onClick={() => toggleMenu(item.label)}
                  className={`flex justify-between items-center w-full px-3 py-2 rounded text-xl transition-all ${
                    openMenu === item.label
                      ? "text-amber-500 font-semibold bg-gray-900 border-r-4 border-amber-500"
                      : "text-white hover:text-amber-500"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {openMenu === item.label ? (
                    <ChevronDownIcon className="w-5 h-5" />
                  ) : (
                    <ChevronRightIcon className="w-5 h-5" />
                  )}
                </button>

                {/* Submódulos */}
                {openMenu === item.label && (
                  <div className="ml-10 mt-1 flex flex-col gap-2">
                    {item.children.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path}
                        className={({ isActive }) =>
                          `text-lg px-2 py-1 rounded transition-all ${
                            isActive
                              ? "text-amber-500 font-semibold"
                              : "text-gray-300 hover:text-amber-400"
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded text-xl transition-all ${
                    isActive
                      ? "text-amber-500 font-semibold bg-gray-900 border-r-4 border-amber-500"
                      : "text-white hover:text-amber-500"
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;