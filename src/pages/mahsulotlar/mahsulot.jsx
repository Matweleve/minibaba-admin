import React, { useEffect, useState } from 'react'
import { Filter, ArrowUpDown, Plus } from "lucide-react"
import "./mahsulot.css"
import Card from '../../ui/card/card'
const Mahsulot = () => {
    
    const [product, setProduct] = useState([])
    async function GetData() {
        const res = await fetch(`https://uzum-api.onrender.com/api/products`)
        const data = await res.json()
        setProduct(data.data)
        console.log(data.data);
    }
    useEffect(() => {
        GetData()
    }, [])
    return (
        <div className="mahsulotlar-page">
            <div className="mahsulotlar-top">
                <div className="mahsulotlar-tabs">
                    <div className="m-tab m-tab-active">Barchasi (24)</div>
                    <div className="m-tab">Faol (18)</div>
                    <div className="m-tab">Qoralama (6)</div>
                </div>
                <div className="mahsulotlar-actions">
                    <button className="filter-btn"><Filter size={15} /> Filter</button>
                    <button className="filter-btn"><ArrowUpDown size={15} /> Saralash</button>
                </div>
            </div>

            <div className="mahsulotlar-list">
                {product.map((a) => (
                    <Card key={a.id} a={a} />
                ))}
            </div>

            <div className="load-more-wrap">
                <button className="load-more-btn">Yana yuklash</button>
            </div>

            <button className="fab-btn">
                <Plus size={16} />
                Yangi mahsulot
            </button>
        </div>
    )
}

export default Mahsulot
