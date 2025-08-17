'use client'
import Image from 'next/image'
export default function ProductCard({product}:{product:any}){
  return(
    <div className="group rounded-xl border p-3 hover:shadow-sm transition">
      <div className="relative w-full aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
        <Image src={product.image} alt={product.name} fill sizes="(max-width:768px) 100vw, (max-width:1200px) 33vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm">
          <p className="font-semibold">{product.name}</p>
          <p className="text-gray-600">KES {product.price.toLocaleString()}</p>
        </div>
      </div>
    </div>)
}
