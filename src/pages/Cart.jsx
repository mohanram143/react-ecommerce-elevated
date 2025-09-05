import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function Cart(){
  const { cart, updateQty, removeFromCart, clearCart, total } = useContext(CartContext)

  if(cart.length===0) return <div className="center card"><h3>Your cart is empty</h3><p>Go add some products.</p></div>

  return (
    <div>
      <h2>Cart</h2>
      <div className="cart-list card">
        <table className="table">
          <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
          <tbody>
            {cart.map(item=>(
              <tr key={item.id}>
                <td className="prod-cell">
                  <img src={item.image} alt={item.title} />
                  <div>
                    <div className="prod-title">{item.title}</div>
                  </div>
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td><input type="number" min="1" value={item.qty} onChange={e=>updateQty(item.id, Number(e.target.value))} /></td>
                <td>${(item.price * item.qty).toFixed(2)}</td>
                <td><button className="btn ghost" onClick={()=>removeFromCart(item.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cart-summary">
          <h3>Total</h3>
          <p className="price-big">${total.toFixed(2)}</p>
          <div style={{marginTop:12}}>
            <button className="btn" onClick={()=>alert('Checkout not implemented in demo')}>Checkout</button>
            <button className="btn ghost" onClick={clearCart} style={{marginLeft:8}}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  )
}
