import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product, onAdd}){
  return (
    <div className="product-card">
      <Link to={'/products/'+product.id}>
        <div className="thumb-wrap">
          <img src={product.image} alt={product.title} />
        </div>
      </Link>
      <div className="product-info">
        <h3 title={product.title}>{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="prod-actions">
          <button onClick={()=>onAdd(product)} className="btn">Add to cart</button>
          <Link to={'/products/'+product.id} className="btn ghost">View</Link>
        </div>
      </div>
    </div>
  )
}
