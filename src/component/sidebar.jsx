import { NavLink } from "react-router-dom";
import { Package, FileText, ClipboardList, Box } from "lucide-react"; // ikon dari lucide-react

const Sidebar = () => {
  const menus = [
    { name: "Dashboard", path: "/", icon: <Package size={20} /> },
    { name: "Mastercard", path: "/mastercard", icon: <FileText size={20} /> },
    { name: "Orders", path: "/orders", icon: <ClipboardList size={20} /> },
    { name: "TypeBox", path: "/typebox", icon: <Box size={20} /> },
    { name: "Paper Spec", path: "/paperspec", icon: <Box size={20} /> },
    { name: "Customer", path: "/customers", icon: <Box size={20} /> },
    { name: "Flute", path: "/flutes", icon: <Box size={20} /> },
  ];

  return (
    <div className="h-screen w-60 bg-gray-900 text-white flex flex-col shadow-lg">
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        📦 Akana System
      </div>

      <nav className="flex-1 p-2">
        {menus.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-colors ${
                isActive ? "bg-gray-700" : "hover:bg-gray-800"
              }`
            }
          >
            {menu.icon}
            <span>{menu.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
        © 2025 Akana
      </div>
    </div>
  );
};

export default Sidebar;
