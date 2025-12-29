'use client'

import { useEffect, useState } from 'react'
import HistoryLayout from '../components/history/HistoryLayout'
import HistoryTable from '../components/history/HistoryTable'
import { getTransaction } from '@/services/transactionService'
import ProductStockList from '../components/history/ProductStockList'

export default function HistoryPage() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getTransaction()
        setTransactions(res.data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  return (
    <HistoryLayout>
      {loading ? (
        <p className="text-center text-gray-500">
          Loading transaksi...
        </p>
      ) : (
         <HistoryTable transactions={transactions}>
      <ProductStockList />
    </HistoryTable>
      )}
    </HistoryLayout>
  )
}
