import Image from "next/image"

export default function ProductCard({ product }) {
  const isOutOfStock = product.stock === 0

  return (
    <div className="border rounded p-4 shadow">
      <Image
        src={product.image}
        alt={product.name}
        width={200}
        height={200}
        className="mx-auto"
      />

      <h3 className="font-bold mt-4">{product.name}</h3>
      <p>Harga: Rp {product.price.toLocaleString("id-ID")}</p>
      <p>Stok: {product.stock}</p>

      <button
        disabled={isOutOfStock}
        className={`w-full mt-4 py-2 rounded text-white
          ${isOutOfStock ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}
        `}
      >
        {isOutOfStock ? 'Habis' : 'Beli'}
      </button>
    </div>
  )
}
