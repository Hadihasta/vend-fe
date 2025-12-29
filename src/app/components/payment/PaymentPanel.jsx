'use client'

import MoneyButton from './MoneyButton'
import { useMoney } from '@/context/MoneyContext'
import { useRouter } from 'next/navigation'

const DENOMS = [2000, 5000, 10000, 20000, 50000]

export default function PaymentPanel() {
  const { totalMoney, resetMoney } = useMoney()
 const router = useRouter()
  return (
    <div className="space-y-6">

 
      <div className="bg-white rounded p-4 shadow">
        <p className="text-gray-500">Total Uang</p>
        <h2 className="text-2xl font-bold">
          Rp {totalMoney.toLocaleString('id-ID')}
        </h2>
      </div>

    
      <div className="grid grid-cols-2 gap-4">
        {DENOMS.map((nominal) => (
          <MoneyButton key={nominal} value={nominal} />
        ))}
      </div>

      <button
        onClick={resetMoney}
        className="w-full bg-red-500 text-white py-3 rounded"
      >
        Kembalikan Uang
      </button>

       <button
        onClick={() => router.push('/history')}
        className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
      >
        Lihat Riwayat Transaksi
      </button>

    </div>
  )
}
