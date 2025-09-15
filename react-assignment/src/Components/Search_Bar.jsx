import React, { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(term);
    }, 300);
    return () => clearTimeout(handler);
  }, [term, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={term}
      onChange={(e) => setTerm(e.target.value)}
      className="border p-2 rounded w-full"
    />
  );
}
