import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import GoPageTopButton from './components/GoPageTopButton'
import AboutUs from './pages/AboutUs'

export default function App() {
  return (
    <>
      <Navbar/>
      <AboutUs/>
      <Footer/>
      <GoPageTopButton/>
    </>
  )
}