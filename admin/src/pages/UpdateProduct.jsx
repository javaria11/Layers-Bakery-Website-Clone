import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    images: "",
    category: "",
    bestseller: false
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await API.get(`/product/${id}`);
      if (response.data.success) {
        const product = response.data.product;
        setData({
          name: product.name,
          description: product.description,
          price: product.price.toString(),
          images: product.images.join(", "),
          category: product.category,
          bestseller: product.bestseller || false
        });
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      alert("Failed to load product details");
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await API.put(`/product/${id}`, {
        ...data,
        price: Number(data.price),
        images: data.images.split(",").map(img => img.trim()),
      });

      if (response.data.success) {
        alert("Product Updated Successfully!");
        navigate("/products");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert(`Failed to update product: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />
        <div className="ml-64 p-8 w-full flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="ml-64 p-8 w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Update Product</h1>
          <button
            onClick={() => navigate("/products")}
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Back to Products
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow max-w-xl"
        >
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              placeholder="Product Name"
              value={data.name}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setData({ ...data, name: e.target.value })}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Description"
              value={data.description}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setData({ ...data, description: e.target.value })}
              rows="3"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price
            </label>
            <input
              type="number"
              placeholder="Price"
              value={data.price}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setData({ ...data, price: e.target.value })}
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Images (comma separated URLs)
            </label>
            <input
              placeholder="Images (comma separated URLs)"
              value={data.images}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setData({ ...data, images: e.target.value })}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <input
              placeholder="Category"
              value={data.category}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setData({ ...data, category: e.target.value })}
              required
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={data.bestseller}
                onChange={(e) => setData({ ...data, bestseller: e.target.checked })}
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">
                Mark as Bestseller
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition disabled:bg-gray-400 w-full"
          >
            {loading ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;