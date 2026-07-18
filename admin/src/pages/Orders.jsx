import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/order/list").then((res) => {
      setOrders(res.data.orders);
    });
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.post("/order/status", { orderId: orderId, status: newStatus });
      
      setOrders(
        orders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
      
      alert("Order status updated successfully!");
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Failed to update order status");
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8 w-full">
        <h1 className="text-2xl font-bold mb-6">Orders</h1>

        <div className="grid gap-4">
          {orders.map((o) => (
            <div
              key={o._id}
              className="bg-white p-5 rounded-xl shadow"
            >
              <div className="mb-3">
                <p className="text-sm text-gray-500">Order ID: {o._id}</p>
                <p className="font-semibold text-lg mt-1">
                  Amount: ${o.amount}
                </p>
                {o.user && (
                  <p className="text-sm text-gray-600 mt-1">
                    Customer: {o.user.name || o.user.email}
                  </p>
                )}
                {o.createdAt && (
                  <p className="text-sm text-gray-500 mt-1">
                    Date: {new Date(o.createdAt).toLocaleDateString()}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">
                  Status:
                </label>
                <select
                  value={o.status}
                  onChange={(e) => handleStatusChange(o._id, e.target.value)}
                  className="border p-2 rounded focus:outline-indigo-500 focus:border-indigo-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {o.items && o.items.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Items:
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {o.items.map((item, index) => (
                      <li key={index}>
                        {item.name} x {item.quantity} - ${item.price}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
            No orders found
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;