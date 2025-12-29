'use client'

import HistoryRow from './HistoryRow'

export default function HistoryTable({ transactions, children }) {
  return (
    <div className="space-y-10">

      {/* ================= TRANSACTION TABLE ================= */}
      {!transactions.length ? (
        <p className="text-gray-500 text-center">
          Belum ada transaksi
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">Tanggal</th>
                <th className="p-3 border">Produk</th>
                <th className="p-3 border">Qty</th>
                <th className="p-3 border">Total</th>
                <th className="p-3 border">Bayar</th>
                <th className="p-3 border">Kembalian</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((trx) => (
                <HistoryRow key={trx.id} trx={trx} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ================= PRODUCT SECTION ================= */}
      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">
          Daftar Produk
        </h2>

        {/* 
          ⬇️ SLOT UNTUK PRODUCT GRID / PRODUCT TABLE
          contoh:
          <ProductStockList />
        */}
        {children ?? (
          <p className="text-gray-500">
            Daftar produk akan ditampilkan di sini
          </p>
        )}
      </div>
    </div>
  )
}
