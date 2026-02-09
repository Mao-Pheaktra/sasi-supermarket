import React from 'react'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
   <footer className="bg-green-600 text-white mt-55 lg:mt-18 md:mt-70">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold mb-3">Sasi SuperMarket</h1>
          <p className="text-sm text-gray-100">
            Fresh groceries, daily needs, and quality products delivered to your door.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-bold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/service" className="hover:underline">Service</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-lg font-bold mb-3">Categories</h2>
          <ul className="space-y-2 text-sm">
            <li>Fruits</li>
            <li>Vegetables</li>
            <li>Meat & Fish</li>
            <li>Dairy Products</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-bold mb-3">Contact Us</h2>
          <p className="text-sm">📍 Phnom Penh, Cambodia</p>
          <p className="text-sm">📞 +855 12 345 678</p>
          <p className="text-sm">✉️ sasisupermarket@gmail.com</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="bg-green-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Sasi SuperMarket. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer