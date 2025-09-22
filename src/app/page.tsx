"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home"|"about"|"services"|"contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-purple-600/80 shadow-md fixed top-0 w-full z-10 backdrop-blur">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          {["home","about","services","contact"].map((p)=>(
            <button key={p} onClick={()=>setActivePage(p as any)}
              className={`${activePage===p?"text-yellow-300 border-b-2 border-yellow-300":"text-gray-200"} hover:text-yellow-300`}>
              {p.charAt(0).toUpperCase()+p.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* Pages */}
      <main className="flex-1 pt-28 px-6">
        {activePage==="home" && (
          <section className="text-center max-w-5xl mx-auto space-y-6">
            <h1 className="text-5xl font-extrabold">Creative Next.js Website</h1>
            <p className="text-lg">A vibrant and colorful theme to showcase Abdul Rehman’s work.</p>
            <img src="/bhatti.jpg" alt="Abdul Rehman"
              className="mx-auto rounded-full border-4 border-yellow-300 shadow-2xl w-72 h-72 object-cover"/>
          </section>
        )}
        {activePage==="about" && (
          <section className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-yellow-300">About Me</h2>
            <p className="leading-relaxed">
              I am Abdul Rehman, a passionate developer focused on blending creativity with functionality. 
              I believe in making web apps not only useful but also beautiful and engaging.
            </p>
          </section>
        )}
        {activePage==="services" && (
          <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-center">
            {["Creative Web Design","Interactive UI","Responsive Development"].map((s)=>(
              <div key={s} className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow hover:scale-105 transition">
                <h3 className="text-xl font-bold text-yellow-300">{s}</h3>
                <p className="mt-2">Delivering {s.toLowerCase()} with style and precision.</p>
              </div>
            ))}
          </section>
        )}
        {activePage==="contact" && (
          <section className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-yellow-300">Contact Me</h2>
            <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-lg hover:underline">📧 abdulrehmanbhatti976@gmail.com</a>
            <a href="tel:+923458229007" className="block text-lg hover:underline">📞 345 8229007</a>
          </section>
        )}
      </main>

      <footer className="bg-purple-700/80 text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()} Abdul Rehman | Creative Theme
      </footer>
    </div>
  )
}
export default Page
