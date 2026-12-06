import { createContext, useContext } from 'react'

// Mở khung đặt hoa từ bất kỳ trang nào: const { openOrder } = useOrder(); openOrder('suong-mai')
export const OrderCtx = createContext({ openOrder: () => {} })
export const useOrder = () => useContext(OrderCtx)
