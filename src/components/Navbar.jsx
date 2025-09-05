import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

export default function Navbar(){
  const { cart } = useContext(CartContext)
  const cartCount = cart.reduce((s,p) => s + p.qty, 0)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const onSearch = (e) => {
    e.preventDefault()
    const query = q.trim()
    if(query) navigate('/products?q=' + encodeURIComponent(query))
    else navigate('/products')
  }

  return (
    <header className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">ReactShop</Link>
        <nav className="nav-links">
          <Link to="/products">Products</Link>
        </nav>
      </div>
      <form onSubmit={onSearch} className="search-form">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products..." />
      </form>
      <div className="nav-right">
        <Link to="/cart" className="cart-btn">Cart ({cartCount})</Link>
      </div>
    </header>
  )
}
