'use client'
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { getProduct } from '@/services/productService'

const PRODUCTS = [
  {
    id: 1,
    name: 'Fruit Tea',
    price: 7000,
    stock: 10,
    image: '/asset/product/fruit tea.jpg',
  },
  {
    id: 2,
    name: 'Fanta',
    price: 8000,
    stock: 5,
    image: '/asset/product/fanta.jpg',
  },
]

export default function ProductGrid() {

  
  useEffect(() => {
    const getMasterProduct = async () => {
      try {
        const res = await getProduct()
        console.log(res)
      } catch (error) {
        console.log(error)
      }
    }

    getMasterProduct()
  }, [])

  return (
    <div className="grid grid-cols-2 gap-6">
      {PRODUCTS.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
        />
      ))}
    </div>
  )
}
