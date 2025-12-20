// src/components/sidebar.jsx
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
} from "lucide-react";
import { useState, useEffect } from "react";

const Sidebar = () => {
  const [openMaster, setOpenMaster] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // API base (sesuaikan .env jika perlu)
  const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoadingUser(false);
      setUser(null);
      return;
    }

    const abort = new AbortController();
    const fetchMe = async () => {
      try {
        setLoadingUser(true);
        const res = await fetch(`${API_BASE}/auth/me`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          signal: abort.signal
        });

        if (!res.ok) {
          // jika token invalid atau expired, hapus token
          if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            setUser(null);
          }
          setLoadingUser(false);
          return;
        }

        const json = await res.json();
        if (json && json.success && json.data) {
          setUser(json.data);
        } else {
          setUser(null);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("Failed to fetch /auth/me", err);
          setUser(null);
        }
      } finally {
        setLoadingUser(false);
      }
    };

    fetchMe();
    return () => abort.abort();
  }, [API_BASE]);

  return (
    <div className="no-print h-screen w-60 bg-[#F7F2EB] dark:bg-gray-800 text-[#6B4F36] dark:text-gray-200 flex flex-col justify-between shadow-lg transition-colors">
      {/* Logo / Title */}
      <div className="p-4 text-xl font-bold text-center border-b border-gray-300">
        Akana
      </div>

      {/* Menu */}
      <nav className="flex-1 p-2 space-y-1">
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
          className={`ml-8 overflow-hidden transition-all duration-300 ease-in-out ${
            openMaster ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <NavLink
          to="/mastercards"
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
            Rumus regular
          </NavLink>
            {/* Paper Spec - Disembunyikan karena tidak digunakan lagi */}
            {/* <NavLink
            to="/paperspec"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md transition-colors
               ${isActive ? "bg-[#6B4F36] text-white" : "hover:bg-[#6B4F36] hover:text-white"}`
            }
          >
            <Package size={16} />
            Paper Spec
          </NavLink> */}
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
      <div className="p-3 border-t border-gray-300 dark:border-gray-700 space-y-3 transition-colors">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-2 p-2 rounded-lg transition-colors
             ${isActive ? "bg-[#6B4F36] dark:bg-blue-600 text-white" : "hover:bg-[#6B4F36] dark:hover:bg-blue-600 hover:text-white"}`
          }
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        {/* User info */}
        <div className="flex items-center gap-2 p-2 rounded-lg bg-white shadow">
          <img
            src={user?.avatar || "https://i.pravatar.cc/40"}
            alt="user"
            className="w-8 h-8 rounded-full"
          />
          <div className="text-sm">
            <p className="font-medium">{loadingUser ? 'Loading...' : (user?.name || 'Guest')}</p>
            <p className="text-gray-500 text-xs">{loadingUser ? '' : (user?.email || '')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;