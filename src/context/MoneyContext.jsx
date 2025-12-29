'use client'

import { createContext, useContext, useState } from 'react'

const MoneyContext = createContext(null)

export const MoneyProvider = ({ children }) => {
  const [totalMoney, setTotalMoney] = useState(0)

  const addMoney = (amount) => {
    setTotalMoney(prev => prev + amount)
  }

  const payMoney = (amount) => {
    setTotalMoney(prev => prev - amount)
  }

  const resetMoney = () => {
    setTotalMoney(0)
  }

  return (
    <MoneyContext.Provider
      value={{ totalMoney, addMoney, payMoney, resetMoney }}
    >
      {children}
    </MoneyContext.Provider>
  )
}

export const useMoney = () => useContext(MoneyContext)
