import React, { useEffect, useState, useContext } from 'react'
import ProductCard from '../components/ProductCard'
import { CartContext } from '../context/CartContext'
import { useLocation } from 'react-router-dom'

function useQuery(){ return new URLSearchParams(useLocation().search) }

export default function Products(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [cat, setCat] = useState('all')
  const [search, setSearch] = useState('')
  const { addToCart } = useContext(CartContext)
  const q = useQuery()

  useEffect(()=>{ setSearch(q.get('q') || '') },[q])

  useEffect(()=>{
    let cancelled=false
    async function fetchAll(){
      setLoading(true)
      try{
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()
        if(cancelled) return
        setProducts(data)
        setCategories(Array.from(new Set(data.map(d=>d.category))))
      }catch(err){
        console.error(err)
      }finally{ if(!cancelled) setLoading(false) }
    }
    fetchAll()
    return ()=> cancelled=true
  },[])

  const filtered = products.filter(p => (cat==='all' || p.category===cat) && (p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())))

  return (
    <div>
      <div className="products-top">
        <div className="filters">
          <select value={cat} onChange={e=>setCat(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <input placeholder="Search in results..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <div className="results-count">{filtered.length} products</div>
      </div>

      {loading ? <p className="center">Loading...</p> : (
        <div className="products-grid">
          {filtered.map(p=> <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
        </div>
      )}
    </div>
  )
}
