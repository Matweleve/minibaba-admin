import React from 'react'
import "./Sidebar.css"
import { Store, LayoutGrid, Archive, ShoppingCart, MessageSquare, BarChart2, Settings } from "lucide-react"
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const navigate=useNavigate("/")
  return (
    <div className='sidebar'>
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Store size={20} color="#fff" />
        </div>
        <div className="sidebar-text1">
          <div className="sidebar-title">Minibaba Seller</div>
          <div className="sidebar-subtitle">Wholesale Panel</div>
        </div>
      </div>

      <div className="sidebar-nav">
        <div onClick={(e)=>(e.preventDefault(),navigate("/asosiypanel"))} className="sidebar-item">
          <LayoutGrid size={18} />
          Asosiy panel
        </div>
        <div onClick={(e)=>(e.preventDefault(),navigate("/"))} className="sidebar-item">
          <Archive size={18} />
          Mahsulotlar
        </div>
        <div onClick={(e)=>(e.preventDefault(),navigate("/buyurtmalar"))} className="sidebar-item">
          <ShoppingCart size={18} />
          Buyurtmalar
        </div>
        <div onClick={(e)=>(e.preventDefault(),navigate("/habarlar"))} className="sidebar-item">
          <MessageSquare size={18} />
          Xabarlar
        </div>
        <div onClick={(e)=>(e.preventDefault(),navigate("/statistika"))} className="sidebar-item">
          <BarChart2 size={18} />
          Statistika
        </div>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-item">
          <Settings size={18} />
          Sozlamalar
        </div>
        <div className="sidebar-user">
          <div className="sidebar-avatar"></div>
          <div className="sidebar-text1">
            <div className="sidebar-title">Alijon Valiyev</div>
            <div className="sidebar-subtitle">Premium account</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar