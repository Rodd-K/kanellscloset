'use client'
import {useState} from 'react'
export default function ContactPage(){
  const [name,setName]=useState('');const [email,setEmail]=useState('');const [message,setMessage]=useState('')
  const handleSubmit=(e:React.FormEvent)=>{e.preventDefault();const mailto=`mailto:zxrodney@gmail.com?subject=${encodeURIComponent('Kanells Closet Inquiry')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;window.location.href=mailto}
  return(
    <section className="max-w-md">
      <h1 className="text-2xl font-extrabold mb-4">Contact</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div><label className="block text-sm font-medium mb-1">Name</label><input value={name} onChange={e=>setName(e.target.value)} className="w-full border rounded-lg px-3 py-2" required/></div>
        <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2" required/></div>
        <div><label className="block text-sm font-medium mb-1">Message</label><textarea value={message} onChange={e=>setMessage(e.target.value)} className="w-full border rounded-lg px-3 py-2 h-32" required/></div>
        <button type="submit" className="px-5 py-2 rounded-full bg-black text-white text-sm font-semibold">Send Email</button>
      </form>
    </section>)
}
