import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Categories = () => {
      const [open, setOpen] = useState(false);
  
  return (
    <div className="relative">
     
      <Link
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 font-bold hover:bg-yellow-300 px-3 py-1 rounded "
      >
        Categories
        <i className={`fa-solid fa-chevron-down text-sm transition ${open ? "rotate-180" : ""}`}></i>
      </Link>
      {open && (
        <div className="absolute left-0 mt-3 w-56  rounded-xl shadow-lg z-50 bg-blue-200">
          
          <Link to="/properties?category=fruit" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🍎 Fruits
</Link>
<Link to="/properties?category=vegetable" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥦 Vegetables
</Link>

<Link to="/properties?category=meat" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥩 Meat
</Link>

<Link to="/properties?category=fish" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🐟 Fish
</Link>

<Link to="/properties?category=drink" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥤 Drinks
</Link>

<Link to="/properties?category=beef" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥩 Beef
</Link>

<Link to="/properties?category=jam" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🍓 Jam
</Link>

<Link to="/properties?category=seafood" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🦐 Seafood
</Link>

<Link to="/properties?category=milk" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥛 Milk
</Link>

<Link to="/properties?category=egg" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🥚 Eggs
</Link>

<Link to="/properties?category=bread" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🍞 Bread
</Link>

<Link to="/properties?category=ice cream" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-amber-200">
  🍨 Ice Cream
</Link>

        </div>
      )}
    </div>
  );
   
}

export default Categories