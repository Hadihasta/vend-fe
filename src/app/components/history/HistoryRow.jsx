'use client'

export default function HistoryRow({ trx }) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="p-3 border">
        {new Date(trx.createdAt).toLocaleString('id-ID')}
      </td>
      <td className="p-3 border">{trx.productName}</td>
      <td className="p-3 border text-center">{trx.qty}</td>
      <td className="p-3 border">
        Rp {trx.totalPrice.toLocaleString('id-ID')}
      </td>
      <td className="p-3 border">
        Rp {trx.moneyPaid.toLocaleString('id-ID')}
      </td>
      <td className="p-3 border text-green-600 font-semibold">
        Rp {trx.change.toLocaleString('id-ID')}
      </td>
    </tr>
  )
}
