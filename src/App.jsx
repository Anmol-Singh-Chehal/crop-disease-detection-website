import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GoPageTopButton from './components/GoPageTopButton'
import ContactUs from './pages/ContactUs'
import Detection from './pages/Detection'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import LogIn from './pages/LogIn'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import { VerifyCode } from './pages/VerifyCode'
import ResetPassword from './pages/ResetPassword'
import Profile from './pages/Profile'
import PredictionHistory from './pages/PredictionHistory'
import Settings from './pages/Settings'
import EditProfile from './pages/EditProfile'

export default function App() {
  return (
    <>
      <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/detection' element={<Detection/>}/>
        <Route path='/about-us' element={<AboutUs/>}/>
        <Route path='/contact-us' element={<ContactUs/>}/>

        <Route path='/login' element={<LogIn/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path='/verify-code' element={<VerifyCode/>}/>
        <Route path='/reset-password' element={<ResetPassword/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/prediction-history' element={<PredictionHistory/>}/>
        <Route path='/settings' element={<Settings/>}/>
        <Route path='/edit-profile' element={<EditProfile/>}/>
      </Routes>

      <Footer/>
      <GoPageTopButton/>
    </>
  )
}