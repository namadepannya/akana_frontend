import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./component/sidebar";

import Dashboard from "./pages/Dashboard";
import MastercardPage from "./pages/MastercardPage";
import AddMastercardPage from "./pages/AddMastercardPage";
import CloneMastercardPage from "./pages/CloneMastercardPage";
 // ✅ Import Print Page
import PrintMCBoxPage from "./pages/PrintMCBoxPage"; // ✅ Import Print MC Box Page
import TypeBoxPage from "./pages/TypeBoxPage";
import Login from "./pages/login";
import PaperSpecPage from "./pages/PaperSpecPage";
import CustomerListPage from "./pages/CustomerListPage";
import AddCustomerPage from "./pages/AddCustomerPage";
import EditCustomerPage from "./pages/EditCustomerPage";
import FlutePage from "./pages/FlutePage";
import AddFlutePage from "./pages/AddFlutePage";
import EditFlutePage from "./pages/EditFlutePage";
import UsersPage from "./pages/UserPage";
import OrderPage from "./pages/OrderPage";
import AddOrderPage from "./pages/AddOrderPage";

function AppLayout() {
  const location = useLocation();

  // Cek apakah sedang di halaman login
  const isLoginPage = location.pathname === "/";

  return (
    <div className="flex">
      {/* Sidebar hanya muncul kalau bukan di login */}
      {!isLoginPage && <Sidebar />}

      <main className="flex-1 bg-gray-100 min-h-screen">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Mastercard Routes */}
          <Route path="/mastercards" element={<MastercardPage />} />
          <Route path="/mastercards/add" element={<AddMastercardPage />} />
          <Route path="/mastercards/clone/:nomc" element={<CloneMastercardPage />} />
          
          {/* ✅ Print Routes */}
          <Route path="/print" element={<PrintMCBoxPage />} />
          
          
          {/* Other Routes */}
          <Route path="/orders" element={<OrderPage />} />
          <Route path="/orders/add" element={<AddOrderPage />} />
          <Route path="/typebox" element={<TypeBoxPage />} />
          <Route path="/paperspec" element={<PaperSpecPage />} />
          <Route path="/customers" element={<CustomerListPage />} />
          <Route path="/customers/add" element={<AddCustomerPage />} />
          <Route path="/customers/edit/:id" element={<EditCustomerPage />} />
          <Route path="/flutes" element={<FlutePage />} />
          <Route path="/flutes/add" element={<AddFlutePage />} />
          <Route path="/flutes/edit/:id" element={<EditFlutePage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;