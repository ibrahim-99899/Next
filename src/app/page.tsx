import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      {/* HERO SECTION */}
      <section className="text-center mb-14">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to My Store
        </h1>

        <p className="text-gray-600 mb-6">
          Simple, fast and clean products landing page
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition">
          Shop Now
        </button>
      </section>

      {/* PRODUCTS SECTION */}
      <section>
        <h2 className="text-2xl font-bold mb-6">
          Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
            />
          ))}
        </div>
      </section>

    </main>
  );
}