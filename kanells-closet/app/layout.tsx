import './globals.css'
import Link from 'next/link'

export const metadata={title:'Kanells Closet',description:'Stylish, affordable women’s fashion in Kenya'}

export default function RootLayout({children}:{children:React.ReactNode}){
  return(
    <html lang="en"><body className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <nav className="container flex items-center justify-between h-16">
          <Link href="/" className="font-extrabold text-lg tracking-wide">Kanells Closet</Link>
          <div className="flex gap-4 text-sm">
            <Link href="/shop" className="hover:underline">Shop</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </nav>
      </header>
      <main className="container py-8">{children}</main>
    </body></html>)
}
