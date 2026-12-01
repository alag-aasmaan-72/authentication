import { createContext, useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect } from "react";
export const AppContext= createContext()

export const AppContextProvider = (props)=>{

    axios.defaults.withCredentials = true 
    
    const backend_url = import.meta.env.VITE_bACKEND_URL

    const[isLoggedin , set_isLoggedin] = useState(false)
    const[userData , setUserdata] = useState(false)

    const get_auth_state = async()=>{

       try {
        const {data} =  await axios.get('https://authentication-backend-mifl.onrender.com'+'/api/auth/is-auth') 

        if(data.success){

            set_isLoggedin(true)
            get_user_data1()

        }




        
       } catch (error) {
        toast.error(error.message)
        
       }
    }

    const get_user_data1 = async()=>{
         console.log("send")
            console.log("send")

        try {
         const {data } = await axios.get('https://authentication-backend-mifl.onrender.com'+'/api/auth/data',{}) 
         console.log(data)
        data.success ? setUserdata(data.userdata) : toast.error(data.message)
            
        } catch (error) {
        toast.error(error.message)
            
        }



    }

    useEffect(()=>{
        get_auth_state()


    }, [])

    const value = { 
        backend_url, 
        isLoggedin, 
        userData,
        setUserdata, 
        set_isLoggedin, 
        get_user_data1

    }

    return (
        <AppContext.Provider value ={value}>

{props.children}
        </AppContext.Provider>
    )
}
