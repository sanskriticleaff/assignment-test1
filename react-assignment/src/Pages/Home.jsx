import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Sort from "../components/Sort";

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    setTimeout(() => {
      fetch("/products.json")
        .then((res) => res.json())
        .then((data) => {
          setProducts(data);
          setFiltered(data);
          setLoading(false);
        });
    }, 800); // simulate delay
  }, []);

  useEffect(() => {
    let result = [...products];

    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (sort) {
      result.sort((a, b) =>
        sort === "asc" ? a.price - b.price : b.price - a.price
      );
    }

    setFiltered(result);
  }, [search, category, sort, products]);

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <main className="p-4">
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <SearchBar onSearch={setSearch} />
        <Filter
          categories={categories}
          selected={category}
          onChange={setCategory}
        />
        <Sort value={sort} onChange={setSort} />
      </div>

      {loading ? (
        <p className="animate-pulse">Loading products...</p>
      ) : filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}
