import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GoPageTopButton from './components/GoPageTopButton'
import ContactUs from './pages/ContactUs'
import Detection from './pages/Detection'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'

export default function App() {
  return (
    <>
      <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/detection' element={<Detection/>}/>
        <Route path='/about-us' element={<AboutUs/>}/>
        <Route path='/contact-us' element={<ContactUs/>}/>
      </Routes>

      <Footer/>
      <GoPageTopButton/>
    </>
  )
}