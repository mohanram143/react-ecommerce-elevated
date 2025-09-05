import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

export default function ProductDetails(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useContext(CartContext)

  useEffect(()=>{
    let cancelled=false
    async function fetchOne(){
      setLoading(true)
      try{
        const res = await fetch('https://fakestoreapi.com/products/'+id)
        const data = await res.json()
        if(cancelled) return
        setProduct(data)
      }catch(err){ console.error(err) }
      finally{ if(!cancelled) setLoading(false) }
    }
    fetchOne()
    return ()=> cancelled=true
  },[id])

  if(loading) return <p className="center">Loading...</p>
  if(!product) return <p className="center">Product not found</p>

  return (
    <div className="product-details card">
      <div className="left"><img src={product.image} alt={product.title} /></div>
      <div className="right">
        <h2>{product.title}</h2>
        <p className="muted">{product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="desc">{product.description}</p>
        <div className="actions">
          <button className="btn" onClick={()=>addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
