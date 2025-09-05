import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }){
  const [cart, setCart] = useState(() => {
    try {
      const s = localStorage.getItem('cart_v2')
      return s ? JSON.parse(s) : []
    } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('cart_v2', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id)
      if(found) return prev.map(p => p.id === product.id ? {...p, qty: p.qty + 1} : p)
      return [...prev, {...product, qty:1}]
    })
  }

  const updateQty = (id, qty) => {
    setCart(prev => prev.map(p => p.id===id ? {...p, qty: qty} : p))
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce((s,p) => s + p.price * p.qty, 0)

  return (
    <CartContext.Provider value={{cart, addToCart, updateQty, removeFromCart, clearCart, total}}>
      {children}
    </CartContext.Provider>
  )
}
