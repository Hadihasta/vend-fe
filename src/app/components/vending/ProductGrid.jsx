'use client'
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { getProduct } from '@/services/productService'

export default function ProductGrid() {
  const [products, setProducts] = useState([])

  const fetchProducts = async () => {
    try {
      const res = await getProduct()

      const mappedProducts = res.data.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        stock: item.stock,
        image: item.image ?? '',
      }))

      setProducts(mappedProducts)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])


  const handleBuySuccess = (productId, qty) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, stock: p.stock - qty }
          : p
      )
    )
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
          onBuySuccess={handleBuySuccess}
        />
      ))}
    </div>
  )
}
