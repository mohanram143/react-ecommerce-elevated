import React, { useEffect, useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [featured, setFeatured] = useState([])
  const { addToCart } = useContext(CartContext)

  useEffect(()=>{
    let cancelled=false
    fetch('https://fakestoreapi.com/products?limit=8')
      .then(r=>r.json())
      .then(data=>{ if(!cancelled) setFeatured(data) })
    return ()=> cancelled=true
  },[])

  return (
    <section className="home">
      <div className="hero">
        <div className="hero-text">
          <h1>Welcome to ReactShop</h1>
          <p>Quality products, great prices. Shop the latest collections.</p>
          <Link to="/products" className="cta">Shop Products</Link>
        </div>
        <div className="hero-img"><img src="https://i.imgur.com/6oKcK3b.png" alt="hero" /></div>
      </div>

      <div className="featured">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featured.map(p=> <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      </div>
    </section>
  )
}
