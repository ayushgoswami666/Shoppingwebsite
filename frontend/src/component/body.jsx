import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function Body({ searchQuery }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  // 🔥 FILTER PRODUCTS BY SEARCH QUERY
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1">
      <section className="pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Store</h1>
          <p className="text-gray-500 mt-2">Buy with web3 wallet!</p>
        </div>
      </section>

      <section className="pb-14">
        <div className="max-w-7xl mx-auto px-4">

          {filteredProducts.length === 0 ? (
            <p className="text-center text-gray-500 py-16 text-xl">
              ❌ No products found for "{searchQuery}"
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} item={p} />
              ))}
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
