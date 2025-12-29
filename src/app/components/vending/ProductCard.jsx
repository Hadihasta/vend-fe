'use client'

import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { buyProductSchema } from '@/schemas/buyProductSchema'
import { useMoney } from '@/context/MoneyContext'
import { buyProduct } from '@/services/productService'

export default function ProductCard({ product, onBuySuccess }) {
  const { totalMoney, payMoney } = useMoney()

  const schema = buyProductSchema(product.price, product.stock, totalMoney)

  const {
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { buy: true },
  })

  const onSubmit = async () => {
    try {
      const payload = {
        productId: product.id,
        productName: product.name,
        price: product.price,
        qty: 1,
        paidAmount: totalMoney,
        change: totalMoney - product.price,
      }

      await buyProduct(payload)

      payMoney(product.price)

      onBuySuccess(product.id, 1)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border rounded p-4 shadow"
    >
      <Image
        src={product.image}
        alt={product.name}
        width={200}
        height={200}
        className="mx-auto"
      />

      <h3 className="font-bold mt-4">{product.name}</h3>
      <p>Harga: Rp {product.price.toLocaleString('id-ID')}</p>
      <p>Stok: {product.stock}</p>

      {errors.buy && <p className="text-red-500 text-sm mt-2">{errors.buy.message}</p>}

      <button
        type="submit"
        disabled={product.stock === 0}
        className="w-full mt-4 py-2 rounded text-white
          bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
      >
        {product.stock === 0 ? 'Habis' : 'Beli'}
      </button>
    </form>
  )
}
