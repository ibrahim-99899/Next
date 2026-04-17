type Props = {
  name: string;
  price: number;
};

export default function ProductCard({ name, price }: Props) {
  return (
    <div className="border rounded-2xl p-5 shadow hover:shadow-xl transition bg-white">
      <h2 className="text-xl font-bold mb-2">{name}</h2>

      <p className="text-gray-600 mb-4">${price}</p>

      <button className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
        Buy Now
      </button>
    </div>
  );
}