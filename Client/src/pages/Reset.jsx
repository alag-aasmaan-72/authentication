import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Reset = () => {
    const navigate = useNavigate() 
    const {backend_url , set_isLoggedin  , get_user_data1 , isLoggedin , userData } = useContext(AppContext)
    axios.defaults.withCredentials = true 

    const [email , set_email] = useState('')
    const [new_password , set_new_password] = useState('')
    const[is_email_sent , set_is_email_sent] = useState('')
    const[otp , set_otp] = useState(0) 
    const[is_otp_submitted, set_is_otp_submitted] = useState(false) 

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


      const on_submit_emial = async(e)=>{
        e.preventDefault()
        try {
          const {data} = await axios.post('https://authentication-backend-mifl.onrender.com' +'/api/auth/send-reset-otp' , {email})  
          if(data.success){
            set_is_email_sent(true)
            toast.success(data.message)
          }
          else{
            toast.error(data.message)
          }


          
        } catch (error) {
           toast.error(error.message)
        }

      }

      const on_sumbit_otp = async(e)=>{
        e.preventDefault() 
      const otp_array =  inputrefs.current.map(e =>e.value) 
      const otp = otp_array.join("") 
      console.log(otp)   
       set_otp(otp) 
      set_is_otp_submitted(true)

      }


      const on_sumbit_new_password = async(e)=>{
        e.preventDefault() 
        try {
          const {data} = await axios.post('https://authentication-backend-mifl.onrender.com'+'/api/auth/reset-password' , {email , otp , new_password}) 

          if(data.success){
            toast.success(data.message) 
            navigate('/login')
          
          }
          else{
            toast.error(data.message)
          }
          
        } catch (error) {
           toast.error(error.message)
        }
      

   

          

     

      }


  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 border border-solid border-red-500 bg-blue-200'> 

      <img
            onClick={() => navigate('/')}
            src={assets.logo}
            alt="Logo"
            className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
          />  

          {!is_email_sent && 

          <form onSubmit={on_submit_emial } className='bg-slate-900 p-8 rounded-lg text-sm'>

            <h1 className='text-white text-2xl text-center mb-4'>
          Reset Password
        </h1>

        <p className='text-center mb-6 text-indigo-300'>
          Enter your Email 
        </p>

        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
          <img src={assets.mail_icon} className='w-3 h-3' />
          <input type="email" placeholder='Email id' required className='bg-transparent text-white outline-none' value={email} onChange={(e)=>{set_email(e.target.value)}} />
        </div>

        <button  className='w-full text-white py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 rounded-full mt-3'>
  Submit
</button>

          </form>}





{!is_otp_submitted && is_email_sent  && 
           <form onSubmit={on_sumbit_otp}className='bg-slate-900 p-8 rounded-lg text-sm'>

            <h1 className='text-white text-2xl text-center mb-4'>
          Reset Password otp
        </h1>

        <p className='text-center mb-6 text-indigo-300'>
          Enter the otp sent to your email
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

        <button className='w-full text-white py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 rounded-full mt-3'>
                            Submit
                                  </button>


          </form>}


          {/*enter new password */}

{is_email_sent && is_otp_submitted && 


 <form onSubmit={on_sumbit_new_password} className='bg-slate-900 p-8 rounded-lg text-sm  '>

            <h1 className='text-white text-2xl text-center mb-4'>
          New Password
        </h1>

        <p className='text-center mb-6 text-indigo-300'>
          Enter new password below 
        </p>

        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
          <img src={assets.lock_icon} className='w-3 h-3' />
          <input type="password" placeholder='password' required className='bg-transparent text-white outline-none' value={new_password} onChange={(e)=>{set_new_password(e.target.value)}} />
        </div>

        <button className='w-full text-white py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 rounded-full mt-3'>
  Submit
</button>


          </form>


}

       







      
    </div>
  )
}

export default Reset
