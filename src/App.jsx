import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useSearchParams } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import axios from 'axios';
import Footer from './components/Footer';
import SingleProduct from './pages/SingleProduct';
import CategoryProduct from './pages/CategoryProduct';

const App = () => {

  const [location, setLocation] = useState()

  const [openDropdown, setOpenDropDown] = useState(false)

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude} = pos.coords
      console.log(latitude, longitude);
     
      try {
      const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
      const response = await axios.get(url);
      setLocation(response.data);
      setOpenDropDown(false)
      console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    })
  }

  useEffect(() => {
    getLocation()
  },[])

  return (
    <BrowserRouter>
    <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropDown={setOpenDropDown}/>
    <Routes>
      <Route path='/' element = {<Home/>}></Route>
      <Route path='/products' element = {<Products/>}></Route>
      <Route path='/products/:id' element = {<SingleProduct/>}></Route>
      <Route path='/category/:category' element={<CategoryProduct />}></Route>
      <Route path='/about' element = {<About/>}></Route>
      <Route path='/contact' element = {<Contact/>}></Route>
      <Route path='/cart' element = {<Cart location={location} getLocation={getLocation}/>}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App;