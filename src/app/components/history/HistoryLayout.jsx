'use client'

import Link from 'next/link'

export default function HistoryLayout({ children }) {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white rounded shadow p-6">
        

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">
            Riwayat Transaksi
          </h1>

          <Link
            href="/"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            ← Kembali ke Vending Machine
          </Link>
        </div>

        {children}
      </div>
    </main>
  )
}
