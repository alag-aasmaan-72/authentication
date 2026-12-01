import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Verifyemail from './pages/Verifyemail'
import Reset from './pages/Reset'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () =>{
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path='/' element ={<Home></Home>}></Route>
        <Route path='/login' element ={<Login></Login>}></Route>
        <Route path='/email-verify' element ={<Verifyemail></Verifyemail>}></Route>
        <Route path='/reset-password' element ={<Reset></Reset>}></Route>
      </Routes>
      
  
      
    </div>
  )
}

export default App
