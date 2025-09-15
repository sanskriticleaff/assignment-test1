import React from "react";

export default function Cart({ cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-3">Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <span>{item.title}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  className="w-16 border rounded text-center"
                />
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
          <p className="font-bold">Total: ${total.toFixed(2)}</p>
        </div>
      )}
    </section>
  );
}
