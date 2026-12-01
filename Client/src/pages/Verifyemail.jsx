
import React, { useEffect } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom' 
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Verifyemail = () => { 
   axios.defaults.withCredentials = true 

   const {backend_url , set_isLoggedin  , get_user_data1 , isLoggedin , userData } = useContext(AppContext)
  

  const navigate = useNavigate()
  const inputrefs = React.useRef([])

  const handleinput= (e,index)=>{
    if(e.target.value.length>0 && index< inputrefs.current.length-1){
      inputrefs.current[index+1].focus() 
    }
  }

  const handledown=(e , index)=>{
    if(e.key=='Backspace' && e.target.value ==='' && index>0) {
      inputrefs.current[index-1].focus()
    }
  }

  const onsubmithandler = async(e)=>{

    try {
      e.preventDefault() 

      const otp_array =  inputrefs.current.map(e =>e.value) 
      const otp = otp_array.join("") 

      const {data} = await axios.post('https://authentication-backend-mifl.onrender.com' +'/api/auth/verify-account' , {otp})  

      if(data.success){
        toast.success(data.message)  
        get_user_data1()
        navigate("/")
      }
      else {
        toast.error(data.message)
      }



      
    } catch (error) {
      toast.error(error.message)
      
    }
  }


  useEffect(()=>{
     console.log("isLoggedin:", isLoggedin)
  console.log("userData:", userData)
  console.log("isaccountverified:", userData?.isaccountverified)
isLoggedin && userData && userData.isverified && navigate('/')


  }, [isLoggedin , userData])
  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 border border-solid border-red-500 bg-blue-200'>

      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="Logo"
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />

      <form onSubmit={onsubmithandler} className='bg-slate-900 p-8 rounded-lg text-sm'>

        <h1 className='text-white text-2xl text-center mb-4'>
          Email Verify OTP
        </h1>

        <p className='text-center mb-6 text-indigo-300'>
          Enter the 6 digit code sent to your Email
        </p>

        <div className='flex justify-between mb-8 gap-2'>

          {Array(6).fill(0).map((_, index) => (
            <input
              type='text'
              maxLength='1'
              key={index}
              required
              className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md outline-none'
              ref={e => inputrefs.current[index] = e}  
              onInput={(e)=>{handleinput(e,index)}}
              onKeyDown={(e)=>{handledown(e , index)}}

              
            />
          ))}

        </div>

        <button
          type='submit'
          className='w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3 rounded-full'
        >
          Verify Email
        </button>

      </form>

    </div>
  )
}

export default Verifyemail
