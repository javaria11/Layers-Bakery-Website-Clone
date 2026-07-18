import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard,Package,PlusCircle,ShoppingCart,LogOut} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  const linkStyle ="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition";

  return (
    <div className="w-64 h-screen bg-gray-900 text-white fixed">
      <div className="p-6 text-2xl font-bold text-indigo-400">
        Admin Panel
      </div>

      <nav className="px-4 space-y-2">
        <NavLink to="/dashboard" className={linkStyle}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink to="/products" className={linkStyle}>
          <Package size={18} /> Products
        </NavLink>

        <NavLink to="/add-product" className={linkStyle}>
          <PlusCircle size={18} /> Add Product
        </NavLink>

        <NavLink to="/orders" className={linkStyle}>
          <ShoppingCart size={18} /> Orders
        </NavLink>

        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition w-full mt-4"
        >
          <LogOut size={18} /> Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
