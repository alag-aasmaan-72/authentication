import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Realbar = () => {

  const navigate = useNavigate()

  const{userData , backend_url,  setUserdata, set_isLoggedin } = useContext(AppContext)  

 const logout = async ()=>{
  try {
    axios.defaults.withCredentials = true 

    const {data } = await axios.post('https://authentication-backend-mifl.onrender.com'+'/api/auth/logout')

    if(data.success) {
      set_isLoggedin(false) 
      setUserdata(false) 
      navigate('/')

    }
    
  } catch (error) {
    
  }


 }

 const sendverification_otp = async ()=>{
   axios.defaults.withCredentials = true 
  try {
      const {data}= await axios.post('https://authentication-backend-mifl.onrender.com'+'/api/auth/send-verify-otp')
      if(data.success) { 
        navigate('/email-verify')
        toast.success(data.message)
      }else {
        toast.error(data.message)
      }
  } catch (error) {
    toast.error(error.message)
    
  }
 }
  
  
  return (
    <div className='w-full flex justify-between p-4 sm:p-6 sm:px-24 absolute top-0'>

       <img onClick={()=>{navigate('/')}}src={assets.logo} alt="" />

       {userData?(<div className=' relative group w-10 h-10 bg-black rounded-full text-white flex justify-center items-center  '> {userData.name[0].toUpperCase()}  
        <div className='absolute hidden group-hover:flex z-10 text-black rounded pt-10 top-0 right-0 justify-center items-center  w-50 h-50 translate-x-24  -translate-y-9'>
          <ul className='flex flex-col gap-4'>
            {!userData.isaccountverified && (<li onClick={sendverification_otp} className='bg-slate-170 rounded-md p-1'>Verify email</li>)}
            
            <li onClick={logout}  className='bg-slate-170 rounded-md p-1'>Logout</li>
          </ul>
        </div>
        
         </div>)
        : 
       (<button onClick={()=>{navigate('/login')}} className='flex items-center gap-2 border border-solid border-gray-500 rounded-full px-6 hover:bg-red-500 transition-all duration-500 '>Login <img src={assets.arrow_icon} alt="" /></button>)}
       
    </div>
  )
}

export default Realbar
