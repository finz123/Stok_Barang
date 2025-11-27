import { Home, Package, BarChart } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="h-screen w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-4 text-2xl font-bold border-b border-gray-700">
        Stock Manager
      </div>
      <nav className="flex-1 p-4 space-y-3">
        <Link to="/" className="flex items-center gap-3 hover:bg-gray-700 p-2 rounded">
          <Home size={20} /> Dashboard
        </Link>
        <Link to="/items" className="flex items-center gap-3 hover:bg-gray-700 p-2 rounded">
          <Package size={20} /> Data Barang
        </Link>
        <Link to="/reports" className="flex items-center gap-3 hover:bg-gray-700 p-2 rounded">
          <BarChart size={20} /> Laporan
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
