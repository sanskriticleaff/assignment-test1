import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        onError={(e) => (e.target.src = "/placeholder.png")}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="font-semibold mt-2">{product.title}</h2>
      <p className="text-gray-700">${product.price}</p>
      <span
        className={`inline-block px-2 py-1 text-sm rounded ${
          product.stock > 0 ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
        }`}
      >
        {product.stock > 0 ? "In Stock" : "Out of Stock"}
      </span>
      <button
        onClick={() => addToCart(product)}
        disabled={product.stock === 0}
        className="mt-3 w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
      >
        Add to Cart
      </button>
    </div>
  );
}
