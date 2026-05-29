import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Categories from "./Categories";
import Useproduct from "./Useproduct";




const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
 const { selectedProduct, setBar,bar ,add,increasAdd} = Useproduct();
const subtotal = selectedProduct.reduce((sum,item)=>{
  const qty = add[item.p.code] || 0
  return sum+qty*item.p.price
},0)
const delivery=1
const total=subtotal+delivery
  const inputSearch=(e)=>{
    const value = e.target.value;
    setSearch(value);
    navigate(`/properties?search=${encodeURIComponent(value)}`)
  }
  return (
    <>     
      <nav className="fixed top-5 left-0 w-full px-4 md:px-6 lg:px-20 py-3 bg-blue-300/70 md:py-4 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <img
              className="w-12 h-12 "
              src="https://cdn-icons-png.flaticon.com/512/6680/6680292.png"
              alt="logo"
            />
            <h1 className="text-white font-bold text-xl whitespace-nowrap">
              Sasi SuperMarket
            </h1>
            <div className="relative ml-2 hidden md:grid lg:flex">
              <input onChange={inputSearch} value={search}
                type="text"
                placeholder="Search..."
                className="w-48 lg:w-64 h-9 pl-9 pr-3 rounded-full outline-none bg-white"
              />
              <i className="bi bi-search absolute left-3 top-2 text-gray-500"></i>
            </div>
          </div>
          <div className="hidden lg:flex gap-8 text-white font-bold">
            <Link className="hover:bg-yellow-300 px-3 py-1 rounded" to="/#homepage">Home</Link>
            <Link className="relative" ><Categories /></Link>

            <Link className="hover:bg-yellow-300 px-3 py-1 rounded" to="/#properties">Properties</Link>
            <Link className="hover:bg-yellow-300 px-3 py-1 rounded" to="/about">About</Link>
            <Link className="hover:bg-yellow-300 px-3 py-1 rounded" to="/service">Service</Link>
            <Link className="hover:bg-yellow-300 px-3 py-1 rounded" to="/contact">Contact</Link>
           
            <button className=" position-relative rounded-5 " onClick={()=>setBar(true)}>     
                <i className="bi bi-shop text-2xl text-yellow-400"></i>
            </button>
            <img className="w-10 rounded-[50%]" src="https://i.pinimg.com/originals/10/55/71/1055714a9f5b283a94a03655032a0287.jpg" alt="" />
           </div>   
             
          <button 
            className="lg:hidden text-white text-3xl ml-3"
            onClick={() => setMenuOpen(true)}
          >
            <i className="bi bi-list"></i>
          </button>
          
        </div>
      </nav>
    

<div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 z-50 ${bar ? "translate-x-0":"translate-x-full"}`}>
  <div className="flex items-center justify-between p-4 border-b">
    <h5 className="text-lg font-semibold">Your Purchasing</h5>
    <button  onClick={()=>setBar(false)} className="text-gray-500 hover:text-gray-800 text-xl">
      ✕
    </button>
  </div>
 
   <div className="p-4 w-auto h-auto">
  {selectedProduct.length > 0 ? (
    <div className="max-h-96 overflow-auto">
      {selectedProduct.map((item) => (
        <div key={item.p.code} className="flex justify-between items-center gap-2 mb-2 border-b pb-2">
          <h2 className="text-lg font-bold truncate">{item.p.name}</h2>
          <h2>{add[item.p.code]}</h2>
          <p className="text-green-500 font-bold text-xl">${item.p.price}</p>
        </div>
      ))}
      <div className="grid gap-3">
      <h1 className="text-xl font-bold w-full bg-green-300">Goods:{subtotal}$</h1>
      <h1 className="text-xl font-bold w-full bg-green-300">Delivery:{delivery}$</h1>
       <h1 className="text-xl font-bold w-full bg-green-300">Payment:{total}$</h1>
       <button className="text-xl font-bold w-full h-12 bg-green-500 rounded text-yellow-200">Pay Now</button>
    </div>
</div>
  ) : (
    <p>No product selected</p>
  )}
  
</div>
  </div>
      {menuOpen && (
        <div
          className="fixed inset-0  bg-opacity-6 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full bg-gray-500 w-64 z-50 transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >       
        <div className="flex justify-end p-4">
          <button
            className="text-white text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <div className="flex flex-col gap-6 px-6 text-white font-bold text-lg">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/#properties" onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/service" onClick={() => setMenuOpen(false)}>Service</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          
        </div>
      </div>
    </>
  );
};

export default Navbar;
