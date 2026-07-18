import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

const Dashboard = () => {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch products
      const productRes = await API.get("/product");
      setTotalProducts(productRes.data.products.length);

      // Fetch orders
      const orderRes = await API.get("/order/list");
      const orders = orderRes.data.orders;

      setTotalOrders(orders.length);

      // Calculate revenue
      const totalRevenue = orders.reduce(
        (sum, order) => sum + order.amount,
        0
      );
      setRevenue(totalRevenue);
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8 w-full">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Products */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-gray-500">Total Products</h3>
            <p className="text-3xl font-bold mt-2">
              {totalProducts}
            </p>
          </div>

          {/* Orders */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-gray-500">Total Orders</h3>
            <p className="text-3xl font-bold mt-2">
              {totalOrders}
            </p>
          </div>

          {/* Revenue */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-gray-500">Revenue</h3>
            <p className="text-3xl font-bold mt-2">
              ${revenue}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
