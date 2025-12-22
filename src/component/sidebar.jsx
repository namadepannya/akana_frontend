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
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";

const Sidebar = () => {
  const [openMaster, setOpenMaster] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on navigation
  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button - Fixed di bagian bawah untuk tidak menghalangi header */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="no-print fixed bottom-6 right-6 z-50 lg:hidden bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 dark:hover:shadow-blue-700/50 hover:scale-110 transition-all duration-300"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile - dengan backdrop blur */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          sidebar-container no-print
          lg:static lg:translate-x-0
          fixed inset-y-0 left-0 z-40
          h-screen w-64
          bg-white dark:bg-gray-800 
          text-gray-900 dark:text-gray-100 
          flex flex-col
          shadow-2xl lg:shadow-lg 
          transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:transition-none
          border-r border-gray-200 dark:border-gray-700
        `}
      >
        {/* Logo / Title dengan gradient */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Akana
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Management System</p>
            </div>
          </div>
        </div>

        {/* Menu - dengan scrollbar custom */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
          <NavLink
            to="/"
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
               ${isActive 
                 ? "bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white shadow-lg" 
                 : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"}`
            }
          >
            <BarChart2 size={20} className="flex-shrink-0" />
            <span className="font-medium">Dashboard</span>
          </NavLink>

          <NavLink
            to="/orders"
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
               ${isActive 
                 ? "bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white shadow-lg" 
                 : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"}`
            }
          >
            <Package size={20} className="flex-shrink-0" />
            <span className="font-medium">Orders</span>
          </NavLink>

          {/* Master Data - Accordion Style */}
          <div className="space-y-1">
            <button
              onClick={() => setOpenMaster(!openMaster)}
              className="flex items-center justify-between gap-3 p-3 rounded-lg transition-all duration-200 w-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 group"
            >
              <div className="flex items-center gap-3">
                <FileText size={20} className="flex-shrink-0" />
                <span className="font-medium">Master Data</span>
              </div>
              <ChevronDown 
                size={16} 
                className={`transition-transform duration-300 ${openMaster ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              className={`ml-4 pl-4 border-l-2 border-gray-200 dark:border-gray-700 space-y-1 overflow-hidden transition-all duration-300 ease-in-out ${
                openMaster ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"
              }`}
            >
              <NavLink
                to="/mastercards"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 rounded-md transition-all duration-200 text-sm
                  ${isActive 
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium" 
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"}`
                }
              >
                <IdCard size={16} className="flex-shrink-0" />
                <span>Master Card</span>
              </NavLink>

              <NavLink
                to="/customers"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 rounded-md transition-all duration-200 text-sm
                  ${isActive 
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium" 
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"}`
                }
              >
                <UserCheck size={16} className="flex-shrink-0" />
                <span>Customer</span>
              </NavLink>

              <NavLink
                to="/typebox"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 rounded-md transition-all duration-200 text-sm
                  ${isActive 
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium" 
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"}`
                }
              >
                <Box size={16} className="flex-shrink-0" />
                <span>Type Box</span>
              </NavLink>

              <NavLink
                to="/flutes"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 rounded-md transition-all duration-200 text-sm
                  ${isActive 
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium" 
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"}`
                }
              >
                <Layers size={16} className="flex-shrink-0" />
                <span>Rumus Regular</span>
              </NavLink>

              <NavLink
                to="/users"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-2.5 rounded-md transition-all duration-200 text-sm
                  ${isActive 
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium" 
                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"}`
                }
              >
                <Users size={16} className="flex-shrink-0" />
                <span>User</span>
              </NavLink>
            </div>
          </div>

          <NavLink
            to="/print"
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
               ${isActive 
                 ? "bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white shadow-lg" 
                 : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"}`
            }
          >
            <Printer size={20} className="flex-shrink-0" />
            <span className="font-medium">Print MC Box</span>
          </NavLink>
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
          <NavLink
            to="/settings"
            onClick={handleNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
               ${isActive 
                 ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white" 
                 : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"}`
            }
          >
            <Settings size={20} className="flex-shrink-0" />
            <span className="font-medium">Settings</span>
          </NavLink>

          {/* User info dengan gradient border */}
          <div className="p-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 border border-gray-200 dark:border-gray-600 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={user?.avatar || "https://i.pravatar.cc/40"}
                  alt="user"
                  className="w-10 h-10 rounded-full ring-2 ring-blue-500 dark:ring-blue-600"
                />
                {/* Online indicator */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                  {loadingUser ? 'Loading...' : (user?.name || 'Guest')}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {loadingUser ? '' : (user?.email || '')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;