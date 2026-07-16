import React from 'react'
import "./Navbar.css"
import { Search, Bell } from "lucide-react"
 
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="nav1">Mahsulotlar</div>
      <div className="nav2">
        <Search size={16} color="#9CA3AF" />
        <input type="text" placeholder="Mahsulot nomi yoki SKU bo'yicha qidiruv..." />
      </div>
      <div className="nav-box">
        <Bell size={20} color="#374151" />
      </div>
    </div>
  )
}
 
export default Navbar
 