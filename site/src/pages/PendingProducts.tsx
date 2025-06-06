import React, { useEffect, useState } from 'react';

const MEDIA_URL = "http://127.0.0.1:8000"; // adapte si besoin

const PendingProducts = () => {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const fetchPendingProducts = () => {
    fetch('http://127.0.0.1:8000/app/products/')
      .then(res => res.json())
      .then(data => {
        setPendingProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleAccept = async (id: number) => {
    await fetch(`http://127.0.0.1:8000/app/approve-product/${id}/`, { method: 'POST' });
    fetchPendingProducts();
  };

  const handleReject = async (id: number) => {
    await fetch(`http://127.0.0.1:8000/app/reject-product/${id}/`, { method: 'POST' });
    fetchPendingProducts();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-semibold mb-4">Pending Products</h1>
      {loading ? (
        <div>Loading...</div>
      ) : pendingProducts.length === 0 ? (
        <div className="text-gray-500">No pending products.</div>
      ) : (
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">Image</th>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Seller</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Posted Date</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingProducts.map((product: any) => (
              <tr key={product.id} className="border-t">
                <td className="px-4 py-2">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={
                        product.images[0].image.startsWith("http")
                          ? product.images[0].image
                          : MEDIA_URL + product.images[0].image
                      }
                      alt={product.title}
                      style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8 }}
                    />
                  ) : (
                    <span className="text-gray-400">No image</span>
                  )}
                </td>
                <td className="px-4 py-2">{product.title}</td>
                <td className="px-4 py-2">{product.description}</td>
                <td className="px-4 py-2">{product.price}</td>
                <td className="px-4 py-2">{product.category}</td>
                <td className="px-4 py-2">{product.status}</td>
                <td className="px-4 py-2">{product.seller}</td>
                <td className="px-4 py-2">{product.location}</td>
                <td className="px-4 py-2">{new Date(product.posted_date).toLocaleString()}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      onClick={() => handleAccept(product.id)}
                    >
                      Accepter
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      onClick={() => handleReject(product.id)}
                    >
                      Refuser
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PendingProducts;