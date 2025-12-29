'use client'

import { useMoney } from '@/context/MoneyContext'

export default function MoneyButton({ value }) {
  const { addMoney } = useMoney()

  return (
    <button
      onClick={() => addMoney(value)}
      className="bg-green-500 text-white py-3 rounded font-semibold"
    >
      Rp {value.toLocaleString('id-ID')}
    </button>
  )
}
