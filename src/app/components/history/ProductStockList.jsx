'use client'

import { useEffect, useState } from 'react'
import { getProduct, updateProductStock } from '@/services/productService'

export default function ProductStockList() {
  const [products, setProducts] = useState([])
  const [loadingId, setLoadingId] = useState(null)

  const fetchProducts = async () => {
    try {
      const res = await getProduct()
      setProducts(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleUpdateStock = async (productId, condition) => {
    try {
      setLoadingId(productId)

    
      const payload = {
        productId,
        condition,
      }

      const res = await updateProductStock(payload)
      await fetchProducts()
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">Produk</th>
            <th className="p-3 border">Harga</th>
            <th className="p-3 border">Stok</th>
            <th className="p-3 border text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="p-3 border font-medium">{product.name}</td>

              <td className="p-3 border">Rp {product.price.toLocaleString('id-ID')}</td>

              <td className="p-3 border text-center">{product.stock}</td>

              <td className="p-3 border">
                <div className="flex justify-center gap-2">
                  <button
                    disabled={loadingId === product.id}
                    onClick={() => handleUpdateStock(product.id, 'decrease')}
                    className="px-3 py-1 bg-red-500 text-white rounded disabled:opacity-50"
                  >
                    -
                  </button>

                  <button
                    disabled={loadingId === product.id}
                    onClick={() => handleUpdateStock(product.id, 'increase')}
                    className="px-3 py-1 bg-green-600 text-white rounded disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
