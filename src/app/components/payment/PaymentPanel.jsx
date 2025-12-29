'use client'

import MoneyButton from "./MoneyButton"

const DENOMS = [2000, 5000, 10000, 20000, 50000]

export default function PaymentPanel() {
  return (
    <div className="space-y-6">
      
      {/* Total Money */}
      <div className="bg-white rounded p-4 shadow">
        <p className="text-gray-500">Total Uang</p>
        <h2 className="text-2xl font-bold">Rp 0</h2>
      </div>

      {/* Money Buttons */}
      <div className="grid grid-cols-2 gap-4">
        {DENOMS.map((nominal) => (
          <MoneyButton key={nominal} value={nominal} />
        ))}
      </div>

      {/* Return Button */}
      <button className="w-full bg-red-500 text-white py-3 rounded">
        Kembalikan Uang
      </button>
    </div>
  )
}
