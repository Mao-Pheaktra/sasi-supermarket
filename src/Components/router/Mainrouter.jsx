import React from 'react'
import {BrowserRouter as Router,Route, Routes } from 'react-router-dom'
import Navbar from '../pages/Navbar'
import Homepage from '../pages/Homepage'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Service from '../pages/Service'
import Footer from '../pages/Footer'
import Scroll from '../Scroll'
import Properties from '../pages/Properties'
import { ProductProvider } from '../pages/Useproduct'


const Mainrouter = () => {

  return (
    <ProductProvider>
    <Router>
        <Navbar />
        <Scroll/>
            <Routes>
                <Route path='/' element={<Homepage />}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/service' element={<Service/>}/>
                <Route path='/properties' element={<Properties/>}/>
            </Routes>
        <Footer/>
    </Router>
    </ProductProvider>
  )
}

export default Mainrouter