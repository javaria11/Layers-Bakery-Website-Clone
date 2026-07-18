import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

const AddProduct = () => {
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    images: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post("/product", {
        ...data,
        price: Number(data.price), // Convert price to number
        images: data.images.split(",").map(img => img.trim()), // Split and trim images
      });
      
      console.log("Product added successfully:", response.data);
      alert("Product Added Successfully!");
      
      // Reset form after successful submission
      setData({
        name: "",
        description: "",
        price: "",
        images: "",
        category: "",
      });
    } catch (error) {
      console.error("Error adding product:", error);
      console.error("Error response:", error.response?.data);
      alert(`Failed to add product: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64 p-8 w-full">
        <h1 className="text-2xl font-bold mb-6">Add Product</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow max-w-xl"
        >
          <input
            placeholder="Product Name"
            value={data.name}
            className="w-full border p-3 rounded mb-3 focus:outline-indigo-500"
            onChange={(e) => setData({ ...data, name: e.target.value })}
            required
          />

          <textarea
            placeholder="Description"
            value={data.description}
            className="w-full border p-3 rounded mb-3 focus:outline-indigo-500"
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows="3"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={data.price}
            className="w-full border p-3 rounded mb-3 focus:outline-indigo-500"
            onChange={(e) => setData({ ...data, price: e.target.value })}
            step="0.01"
            min="0"
            required
          />

          <input
            placeholder="Images (comma separated URLs)"
            value={data.images}
            className="w-full border p-3 rounded mb-3 focus:outline-indigo-500"
            onChange={(e) => setData({ ...data, images: e.target.value })}
          />

          <input
            placeholder="Category"
            value={data.category}
            className="w-full border p-3 rounded mb-3 focus:outline-indigo-500"
            onChange={(e) => setData({ ...data, category: e.target.value })}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition disabled:bg-gray-400"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;