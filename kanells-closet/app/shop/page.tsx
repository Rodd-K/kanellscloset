'use client'
import {useMemo,useState} from 'react'
import ProductCard from '@/components/ProductCard'
import productsData from '@/data/products.json'

type Product={id:string,name:string,price:number,category:'clothes'|'shoes',image:string,remote?:boolean}
const tabs=[{key:'clothes',label:'Clothes'},{key:'shoes',label:'Shoes'},{key:'all',label:'All'}] as const

export default function ShopPage(){
  const [tab,setTab]=useState<'clothes'|'shoes'|'all'>('all')
  const products=productsData as unknown as Product[]
  const filtered=useMemo(()=>tab==='all'?products:products.filter(p=>p.category===tab),[tab,products])
  return(
    <div className="space-y-6">
      <div className="flex gap-2">
        {tabs.map(t=> (
          <button key={t.key} onClick={()=>setTab(t.key as any)} className={`px-4 py-2 rounded-full border text-sm ${tab===t.key?'bg-black text-white':'bg-white hover:bg-gray-50'}`}>{t.label}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </div>)
}
