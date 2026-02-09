import React, { useEffect, useState } from 'react'
import Properties from './Properties';
import { data, Link } from "react-router-dom";
const Homepage = () => {
  const [likes, setLikes] = useState([]);

const toggleLike = (index) => {
  const updated = [...likes];
  updated[index] = !updated[index];
  setLikes(updated);
};


  return (
    <div id='homepage'>
      <img className='w-full h-screen relative md:min-w-auto  lg:w-full ' src="https://wallpapers.com/images/hd/grocery-items-white-bag-fedaqyaoue09qbeh.jpg" alt="" />
          <h1 className='absolute top-[30%] p-5 text-5xl  md:text-6xl lg:text-6xl text-green-400 font-bold w-110 md:min-w-auto lg:w-full transform transition-transform duration-300 hover:scale-90'>We bring the store to your door</h1>
      <h1 className='absolute top-[50%] lg:p-5  text-green-400 font-bold w-70 texl-2xl mx-10 lg:w-full lg:mt-0 mt-10 md:mt-2 md:text-2xl md:mx-5'>Stock up on your favorite groceries with fresh deals, exclusive discounts, and special bundles.</h1>
      <Link to="/#properties" type='button' className='absolute top-[65%] p-5 mx-30 bg-green-300 text-orange-400 rounded font-bold mt-10 transform transition-transform duration-300 hover:scale-90 md:text-2xl'><i className="bi bi-cart4 "></i>Shop Now</Link>
      <div className='w-full h-screen md:min-w-auto lg:h-auto lg:w-full '>
      <h1 className='text-2xl font-bold p-1 mx-4'>Categories</h1>
      <h1 className='text-green-600 text-end mx-5 cursor-pointer my-2'>View More</h1>
      <div className='grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4 lg:gap-6  lg:mx-6'>
        <Link to="/properties?category=fruit">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/7910/7910224.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Fruits</h1>
        </div>
        </Link>
        <Link to="/properties?category=bread">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/4241/4241664.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Breads</h1>
        </div>
        </Link>
        <Link to="/properties?category=vegetable">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/7910/7910612.png" alt="" />
        <h1 className='absolute mt-20 mx-3 '>Vegetables</h1>
        </div>
        </Link>
        <Link to="/properties?category=drink">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/16779/16779235.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Drinks</h1>
        </div>
        </Link>
        <Link to="/properties?category=fish">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/3075/3075494.png" alt="" />
        <h1 className='absolute mt-20 mx-8 '>Fish</h1>
        </div>
        </Link>
        <Link to="/properties?category=meat">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/16779/16779245.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Meat</h1>
        </div>
        </Link>
        <Link to="/properties?category=jam">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/2515/2515286.png" alt="" />
        <h1 className='absolute mt-20 mx-8 '>Jam</h1>
        </div>
        </Link>
        <Link to="/properties?category=seafood">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/4531/4531868.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Seafood</h1>
        </div>
        </Link>
        <Link to="/properties?category=egg">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/2713/2713474.png" alt="" />
        <h1 className='absolute mt-20 mx-7 '>Eggs</h1>
        </div>
        </Link>
        <Link to="/properties?category=beef">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/3143/3143643.png" alt="" />
        <h1 className='absolute mt-20 mx-7 '>Beefs</h1>
        </div>
        </Link>
        <Link to="/properties?category=ice cream">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/4763/4763524.png" alt="" />
        <h1 className='absolute mt-20 mx-6 '>Ice cream</h1>
        </div>
        </Link>
        <Link to="/properties?category=milk">
        <div className='bg-white  w-[100px] h-[120px] rounded-3xl text-center grid gap-0' >
        <img className='object-cover p-4 relative' src="https://cdn-icons-png.flaticon.com/512/9954/9954768.png" alt="" />
        <h1 className='absolute mt-20 mx-7 '>Milk</h1>
        </div>
        </Link>
      </div>
      <h1 className='text-2xl font-bold p-1 mx-4 mt-4'>Popular product& Dicount</h1>
      <div className='w-auto h-[60vh] md:w-auto lg:w-auto  md:h-auto lg:h-auto grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 lg:gap-1 mt-3 md:mx-2 lg:mx-10'> 
         <div className='  rounded-3xl text-center grid gap-0 ' >
          <img className=' p-2 object-cover rounded-2xl w-[900px] h-[305px] relative' src="https://i.pinimg.com/1200x/8b/40/1b/8b401b77aa686dc854e8e8514c86a23e.jpg" alt="" />
          <div className='p-2 absolute w-[250px] h-[305px] m-2 '>
            <h1 className='text-2xl font-bold text-yellow-400 text-start p-1 bg-white w-40 rounded-3xl'><i className="fa-solid fa-tags text-3xl"></i>30% OFF</h1>
             <Link className='bg-violet-500 text-white absolute rounded w-20 h-8 mt-30 ' to="/properties?category=drink">Go now</Link>
          </div>
           </div>
            <div className=' w-auto h-auto rounded-3xl text-center grid gap-0 ' >
          <img className=' p-2 object-cover rounded-2xl w-[900px] h-[305px] relative' src="https://i.pinimg.com/1200x/8f/47/27/8f47276ee9c795d8efae52da74694fc3.jpg" alt="" />
          <div className='p-2 absolute w-[250px] h-[305px] m-2 '>
            <h1 className='text-2xl font-bold text-yellow-400 text-start p-1 bg-white w-40 rounded-3xl'><i className="fa-solid fa-tags text-3xl"></i>30% OFF</h1>
            <Link className='bg-violet-500 text-white absolute rounded w-20 h-8 mt-30 ' to="/properties?category=ice cream">Go now</Link>
          </div>
           </div>
            <div className='w-auto h-auto rounded-3xl text-center grid gap-0 relative' >
          <img className='p-2 object-cover rounded-2xl w-[900px] h-[305px]' src="https://i.pinimg.com/1200x/2c/8c/5c/2c8c5c8aa59b2125e159b5cf3ff8c7f5.jpg" alt="" />
          <div className='p-2 absolute w-[250px] h-[305px] m-2 '>
            <h1 className='text-2xl font-bold text-yellow-400 text-start p-1 bg-white w-40 rounded-3xl'><i className="fa-solid fa-tags text-3xl"></i>30% OFF</h1>
             <Link className='bg-violet-500 text-white absolute rounded w-20 h-8 mt-30 ' to="/properties?category=milk">Go now</Link>
          </div>
           </div>
          
        </div>
        <div className='w-full md:min-w-auto lg:w-full grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 lg:h-[55vh] lg:p-9 lg:mt-20 mt-120'>
            <img className='object-cover ' src="https://png.pngtree.com/png-vector/20231116/ourmid/pngtree-assortment-of-grocery-items-arranged-on-png-image_10536689.png" alt="" />
            <section className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-2 md:gap-3 lg:gap-3'>
            <h1 className='bg-pink-100 rounded-3xl p-2'>
              <img className='object-cover w-7' src="https://cdn-icons-png.flaticon.com/512/8890/8890171.png" alt="" />
              Original source Sour products in a supermarket include items like lemons, limes, vinegar, yogurt, pickles, and fermented foods.
               These products add a tangy, refreshing taste to meals and are often used to enhance flavor, balance sweetness. </h1>
               <h1 className='bg-sky-100 rounded-3xl p-2'>
                <img className='object-cover w-7' src="https://cdn-icons-png.flaticon.com/512/8072/8072854.png" alt="" />
                Quality source Sour products in a supermarket include items like lemons, limes, vinegar, yogurt, pickles, and fermented foods.
               These products add a tangy, refreshing taste to meals and are often used to enhance flavor, balance sweetness. </h1>
               <h1 className='bg-yellow-100 rounded-3xl p-2'>
                <img className='object-cover w-7' src="https://cdn-icons-png.flaticon.com/512/9528/9528844.png" alt="" />
                Discount source Sour products in a supermarket include items like lemons, limes, vinegar, yogurt, pickles, and fermented foods.
               These products add a tangy, refreshing taste to meals and are often used to enhance flavor, balance sweetness. </h1>
            </section>
        </div>
      </div>
      <div id='properties'><Properties /></div>
      
    </div>
    
  )
}

export default Homepage