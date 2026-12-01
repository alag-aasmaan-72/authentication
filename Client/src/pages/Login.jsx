import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'




const Login = () => { 
  const navigate = useNavigate() 

  const {backend_url , set_isLoggedin  , get_user_data1 } = useContext(AppContext)

  const [state , setstate] = useState('signup')
  const [name , setname] = useState('')
  const [email , setemail] = useState('')
  const [password , setpassword] = useState('')
 


  const handler = async (e)=>{
    try {
      e.preventDefault()  
      axios.defaults.withCredentials = true 
      if(state ==='signup'){
       const {data} =  await axios.post('https://authentication-backend-mifl.onrender.com'+'/api/auth/register' , {name , email,password} , )
       if(data.success){
        toast.success(data.message);  // Green success notification
       
        set_isLoggedin(true) 
         get_user_data1()


        navigate('/') 

       }else {
        toast.error(data.message)
       }

      }else{

         const {data} =  await axios.post( 'https://authentication-backend-mifl.onrender.com'+'/api/auth/login' , {email,password})
       if(data.success){
        set_isLoggedin(true) 
       get_user_data1()
        

        navigate('/') 

       }else {
        toast.error(data.message)
       }
        

      }
      
    } catch (error) {
      toast.error(error.message)

      
    }

  }




  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 border border-solid border-red-500 bg-blue-200'>
        <img onClick={()=>{navigate('/')}} src={assets.logo} alt="" className='absolute left-5 sm:left-20 top-5 w-28 sm_w-32 cursor-pointer' />

        <div className='bg-slate-800 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 '>
          <h2 className='text-3xl font-semibold text-white text-center'>{state === 'signup'? "create account" : "login account"}</h2>
          <p className='text-center mb-3'>{state === 'signup'? "create your  account" : "login account"}</p>
          <form onSubmit={handler}>
            {state==='signup' ? (<div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-gray-500'>
              <img src={assets.person_icon} alt="" />
              <input onChange={(e)=>{setname(e.target.value)}} value={name} type="text" placeholder='Full name' required  className='text-white bg-transparent outline-none' />
            </div>) : ""}

            <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-gray-500'>
              <img src={assets.mail_icon} alt="" />
              <input  onChange={(e)=>{setemail(e.target.value)}} value={email}   type="text" placeholder='email id' required  className='text-white bg-transparent outline-none' />
            </div>

            <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-gray-500'>
              <img src={assets.lock_icon} alt="" />
              <input  onChange={(e)=>{setpassword(e.target.value)}} value={password}  type="text" placeholder='password' required  className='text-white bg-transparent outline-none' />
            </div>

            <p  onClick={()=>{navigate('/reset-password')}}className='cursor-pointer mb-2'>Forgot password</p>


            <button className='w-full py-2 bg-blue-200 text-black mb-4 rounded-full'>{state} </button>

            
          </form>
          
          {state === "signup" ? (   <p className='text-sm mb-2 text-gray-500'>Aready have an account {' '}
            <span onClick={()=>{setstate('signin'), setpassword("") , setemail("")}}className='text-blue-400'>Login here</span>
          </p>) : ( <p className='text-sm text-gray-500'>Dont have an account {' '}
            <span onClick={()=>{setstate('signup'), setpassword("") , setemail("") , setname("")}} className='text-blue-400 '>Sign up</span>
          </p>)}

       


         
        </div>
      
    </div>
  )
}

export default Login
