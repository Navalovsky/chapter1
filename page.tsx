"use client";
import Image from "next/image";
import { useState } from "react";

//mulai ngoding//
export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  return (
  <div>
   <header className="flex justify-between items-center px-8 py-6 shadow-2xl">
    <div className="text-2xl font-bold text-yellow-500">Freya</div>
    <nav className="space-x-6 text-gray-700">
      <a href="#" className="hover:text-yellow-500">Home</a>
      <a href="#" className="hover:text-yellow-500">Pages</a>
      <a href="#" className="hover:text-yellow-500">Blog</a>
      <a href="#" className="hover:text-yellow-500">Portfolio</a>
      <a href="#" className="hover:text-yellow-500">Shop</a>
      <a href="#" className="hover:text-yellow-500">Contact</a>
    </nav>
    <button className="bg-black text-white px-4 py-2 rounded hover:bg-yellow-500 transition">Contact Me</button>
  </header>

  
  <section className="flex flex-col md:flex-row items-center px-8 md:px-20 py-16 md:py-24">
    <div className="md:w-1/2 space-y-4">
      <h1 className="text-4xl md:text-5xl font-bold">
        Hi! I’m <span className="text-yellow-500">Freya Jayawardana</span> –<br className="hidden md:inline" />
        <span className="text-3xl md:text-4xl">JKT48 Member</span>
      </h1>
      <p className="text-gray-600 max-w-md">
        Product Designer and Digital Creator working to design intuitive and beautiful interfaces.
      </p>
      <div className="flex space-x-4">
        <button className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600 transition">Download CV</button>
        <button className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded hover:bg-yellow-500 hover:text-white transition">Hire Me Now</button>
      </div>
    </div>
    <div className="md:w-1/2 mt-8 md:mt-0 flex justify-end">
      <img src="img/freya.jpg" alt="Ameli Nimbus" className="w-72 h-72 object-cover rounded-full border-4 border-yellow-500" />
    </div>
  </section>

  
  <section className="px-8 md:px-20 py-12 bg-gray-50">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
      <div className="bg-white p-6 rounded-lg shadow-xl">
        <h3 className="font-bold">UI/UX Designer</h3>
        <p className="text-sm text-gray-500">User-Centered Design</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-xl">
        <h3 className="font-bold">Photographer</h3>
        <p className="text-sm text-gray-500">Studio & Lifestyle</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-xl">
        <h3 className="font-bold">Freelancer</h3>
        <p className="text-sm text-gray-500">Available Now</p>
      </div>
    </div>
  </section>

  <section className="px-8 md:px-20 py-16 flex flex-col md:flex-row items-center">
    <div className="md:w-1/2">
      <img src="img/freya2.png" alt="Hi There" className="rounded-full mx-auto w-60 h-60 object-cover" />
    </div>
    <div className="md:w-1/2 mt-8 md:mt-0 space-y-4">
      <h2 className="text-3xl font-bold">Need Creative Design? I can Help You!</h2>
      <p className="text-gray-600 max-w-lg">
        I craft immersive UI/UX experiences focused on user needs and branding. Let’s make your project stand out with clean, intuitive, and engaging designs.
      </p>
      <div className="flex space-x-4">
        <a href="#" className="text-blue-600">Facebook</a>
        <a href="#" className="text-pink-500">Instagram</a>
        <a href="#" className="text-blue-400">Twitter</a>
        <a href="#" className="text-gray-900">LinkedIn</a>
      </div>
    </div>
  </section>

<div className="grid md:grid-cols-2 gap-10 p-10 shadow-lg rounded-lg max-w-6xl w-full ml-50">
        <div>
          <h2 className="text-xl font-bold mb-4">Other History</h2>
          <p className="text-sm text-gray-600 mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo quod inventore fugit deleniti debitis a iure voluptatum error accusantium quae? Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi dicta non dignissimos, placeat labore perferendis praesentium aut vitae cum laborum porro illo ipsa architecto eaque odio totam. Autem, placeat impedit.
          </p>

          <div className="mb-4">
            <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
              <span>Pemahaman</span><span>80%</span>
            </div>
            <div className="w-full bg-gray-300 h-2 rounded-full">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
              <span>Menambah Wawasan</span><span>60%</span>
            </div>
            <div className="w-full bg-gray-300 h-2 rounded-full">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
              <span>Keduanya</span><span>90%</span>
            </div>
            <div className="w-full bg-gray-300 h-2 rounded-full">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>

      
        <div className="grid grid-cols-2 gap-6">
          {[
            { title: "World War I", icon: "" },
            { title: "Cold War", icon: "" },
            { title: "History of Country", icon: "" },
            { title: "Other", icon: "" },
          ].map((item, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          ))}
        </div>

    </div>
    </div>
    
  )
}