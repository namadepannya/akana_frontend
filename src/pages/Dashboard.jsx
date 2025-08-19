import { useNavigate } from "react-router-dom";
import { useTypeBoxes } from "../hooks/useTypeBoxes";

export default function Dashboard() {
  const navigate = useNavigate();
  const { typeBoxes, loading } = useTypeBoxes(navigate);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      PaperSpecPage.jsx
      

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded mt-4"
      >
        Logout
      </button>
    </div>
  );
}
