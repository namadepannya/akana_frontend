import { NavLink } from "react-router-dom";
import {
  BarChart2,
  Package,
  FileText,
  Users,
  Box,
  Printer,
  Settings,
  IdCard,
  UserCheck,
  Layers,
  Archive,
} from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const [openMaster, setOpenMaster] = useState(false);

  return (
    <div className="h-screen w-60 bg-[#F7F2EB] text-[#6B4F36] flex flex-col justify-between shadow-lg">
      {/* Logo / Title */}
      <div className="p-4 text-xl font-bold text-center border-b border-gray-300">
        Akana
      </div>

      {/* Menu */}
      <nav className="flex-1 p-2 space-y-1">
        {/* Dashboard */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
             ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
          }
        >
          <BarChart2 size={20} />
          <span>Dashboard</span>
        </NavLink>

        {/* Orders */}
        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
             ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
          }
        >
          <Package size={20} />
          <span>Orders</span>
        </NavLink>

{/* Master Data */}
<button
  onClick={() => setOpenMaster(!openMaster)}
  className="flex items-center gap-3 p-3 rounded-lg transition-colors w-full hover:bg-[#6B4F36] hover:text-white"
>
  <FileText size={20} />
  <span>Master Data</span>
</button>

<div
  className={`ml-8 overflow-hidden transition-all duration-700 ease-in-out ${
    openMaster ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
  }`}
>
  <NavLink
    to="/mastercard"
    className={({ isActive }) =>
      `flex items-center gap-2 p-2 rounded-md transition-colors 
       ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
    }
  >
    <IdCard size={16} />
    Master Card
  </NavLink>
  <NavLink
    to="/customers"
    className={({ isActive }) =>
      `flex items-center gap-2 p-2 rounded-md transition-colors 
       ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
    }
  >
    <UserCheck size={16} />
    Customer
  </NavLink>
  <NavLink
    to="/typebox"
    className={({ isActive }) =>
      `flex items-center gap-2 p-2 rounded-md transition-colors 
       ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
    }
  >
    <Box size={16} />
    Type Box
  </NavLink>
  <NavLink
    to="/flutes"
    className={({ isActive }) =>
      `flex items-center gap-2 p-2 rounded-md transition-colors 
       ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
    }
  >
    <Layers size={16} />
    Flute
  </NavLink>
  <NavLink
    to="/users"
    className={({ isActive }) =>
      `flex items-center gap-2 p-2 rounded-md transition-colors 
       ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
    }
  >
    <Users size={16} />
    User
  </NavLink>
</div>

        {/* Print */}
        <NavLink
          to="/print"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
             ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
          }
        >
          <Printer size={20} />
          <span>Print MC Box</span>
        </NavLink>
      </nav>

      {/* Bottom Section */}
      <div className="p-3 border-t border-gray-300 space-y-3">
        {/* Settings */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-2 p-2 rounded-lg transition-colors 
             ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
          }
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        {/* User info */}
        <div className="flex items-center gap-2 p-2 rounded-lg bg-white shadow">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-8 h-8 rounded-full"
          />
          <div className="text-sm">
            <p className="font-medium">Deyuna Rusmiland</p>
            <p className="text-gray-500 text-xs">deyuna@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
