import React from 'react'
import "./card.css"
import { Pencil, Trash2, RefreshCw, Eye, Clock } from "lucide-react"
 
const Card = ({ a }) => {
  return (
    <div className="product-row">
      <img className="product-row-img" src={a.imageUrl} alt={a.name} />
 
      <div className="product-row-body">
        <div className="product-row-top">
          <span className="product-sku">SKU: {a.slug}</span>
        </div>
        <div className="product-row-name">{a.name}</div>
        <div className="product-row-price">{a.discountedPrice}-{a.price}{a.currnecy}</div>
        <div className="product-row-meta">
          <span><RefreshCw size={13} /> MOQ: {a.minOrderQuantity}</span>
          <span>
          </span>
        </div>
      </div>
 
      <div className="product-row-actions">
        <button className="icon-btn"><Pencil size={16} /></button>
        <button className="icon-btn icon-btn-danger"><Trash2 size={16} /></button>
      </div>
    </div>
  )
}
 
export default Card