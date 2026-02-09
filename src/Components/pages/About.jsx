import React from 'react'

const About = () => {
  return (
    <div >
    <div  className='w-full min-h-screen md:min-w-auto lg:w-full'>
      <img className='w-full h-screen relative object-cover md:min-w-auto lg:w-full' src="https://www.aaon.com/hubfs/Photos/Stock/iStock-1497211470.jpg" alt="" />
      <h1 className='font-bold text-5xl md:text-7xl lg:text-7xl text-fuchsia-500 absolute top-[40%] text-center lg:mx-80 md:mx-40 transform transition-transform duration-300 hover:scale-110'>ABOUT SASI SUPERMARKET</h1>
      <div className='flex'>
        <section className='w-full h-[50vh] p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2'>
          <h1 className='font-bold lg:text-3xl text-[15px] w-100 transform transition-transform duration-300 hover:scale-110'>WHO WE ARE?</h1>
          <p className='mt-60 md:mt-8 lg:mt-15 lg:w-full lg:mx-[-220px]  lg:text-xl text-[13px] w-100'><span className='hover:text-orange-400 font-bold'>Sasi Supermarket</span> stores are Phnom Penh’s first and only 24 hours supermarket.
             We aim to be a destination store for imported items that no one else carries,
              as well as a one-stop shop for all your everyday staples such as fresh fruit and 
              veg, meats, bakery and the local brands you buy every day.</p>
          </section>
          <img className='w-[90%] p-10 mx-[-43px] h-[50vh] object-cover mt-0 md:mt-8 lg:mt-10' src="https://file.aiquickdraw.com/imgcompressed/img/compressed_66f3143f158a7181b3a4c05b1bf9ca44.webp" alt="" />
      </div>
      <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2'>
         <img className='w-full p-10 h-[50vh] object-cover mt-0 md:mt-0 lg:mt-8' src="https://png.pngtree.com/png-vector/20250825/ourlarge/pngtree-modern-grocery-store-aisle-with-colorful-shelves-and-fresh-produce-png-image_17223458.webp" alt="" />
      
        <section className='w-full lg:w-full h-[50vh] p-10'>
          <h1 className='font-bold lg:text-3xl transform transition-transform duration-300 hover:scale-110'>WHAT MAKE SASI DIFFERENT?</h1>
          <p className='mt-auto md:mt-8 lg:mt-10'><span className='hover:text-orange-400 font-bold'>Sasi Supermarket</span> stores are Phnom Penh’s first and only 24 hours supermarket.
             We aim to be a destination store for imported items that no one else carries,
              as well as a one-stop shop for all your everyday staples such as fresh fruit and 
              veg, meats, bakery and the local brands you buy every day.</p>
          </section>
         </div>
         
      <div className='grid md:grid-cols-1 lg:grid-cols-3'>
    
        <section className='lg:w-[50%] w-full h-[50vh] p-10 absolute mx-auto md:mx-5 lg:mx-20'>
          <h1 className='font-bold lg:text-3xl transform transition-transform duration-300 hover:scale-110'>CUSTOMER SATISFACTION</h1>
          <p className='mt-10 text-[12px] md:text-[16px]'><span className='hover:text-orange-400 font-bold'>Sasi Supermarket</span> stores are Phnom Penh’s first and only 24 hours supermarket.
             We aim to be a destination store for imported items that no one else carries,
              as well as a one-stop shop for all your everyday staples such as fresh fruit and 
              veg, meats, bakery and the local brands you buy every day.</p>
          </section>
           <img className='w-[60%] lg:w-[88%] md:w-[35%] h-auto object-cover relative md:mt-50 mt-60 lg:mt-45 md:mx-120 mx-20 lg:mx-210 ' src="https://image.similarpng.com/file/similarpng/original-picture/2020/08/Fresh-vegetables-and-fruits-illustration-on-transparent-background-PNG.png" alt="" />
      
          <section className='lg:w-[50%] md:h-auto p-10 mt-80 lg:mt-70 md:mx-5 absolute'>
          <h1 className='font-bold lg:text-3xl transform transition-transform duration-300 hover:scale-110 mt-37'>SHOPING AT THE SASI SUPERMARKET</h1>
          <p className='mt-10 text-[12px] md:text-[16px] '><span className='hover:text-orange-400 font-bold'>Sasi Supermarket</span> stores are Phnom Penh’s first and only 24 hours supermarket.
             We aim to be a destination store for imported items that no one else carries,
              as well as a one-stop shop for all your everyday staples such as fresh fruit and 
              veg, meats, bakery and the local brands you buy every day.</p>
          </section>
          
         </div>
        
    </div>
    </div>
  )
}

export default About