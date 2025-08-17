import Link from 'next/link'

export default function HomePage(){
  return(
    <div className="space-y-10">
      <section className="rounded-2xl bg-gray-100 p-8 md:p-14 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold">Kanells Closet</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Curated women’s clothes and shoes — stylish, affordable, and ready for every occasion.</p>
        <Link href="/shop" className="inline-block mt-6 px-6 py-3 rounded-full bg-black text-white text-sm font-semibold">Shop Now</Link>
      </section>
      <section className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl border p-6"><h3 className="font-bold">New Arrivals</h3><p className="text-gray-600 text-sm mt-2">Fresh styles you’ll love.</p></div>
        <div className="rounded-xl border p-6"><h3 className="font-bold">Shoes</h3><p className="text-gray-600 text-sm mt-2">Heels, sandals & more.</p></div>
        <div className="rounded-xl border p-6"><h3 className="font-bold">Clothes</h3><p className="text-gray-600 text-sm mt-2">Dresses, tops & skirts.</p></div>
      </section>
    </div>)
}
