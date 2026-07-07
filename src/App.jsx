import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GoPageTopButton from './components/GoPageTopButton'
import ContactUs from './pages/ContactUs'
import Detection from './pages/Detection'

export default function App() {
  return (
    <>
      <Navbar/>
      <Detection/>
      <Footer/>
      <GoPageTopButton/>
    </>
  )
}