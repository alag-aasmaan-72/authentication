import React from 'react'
import Header from '../components/Header'
import Realbar from '../components/Realbar'

const Home = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-[url("/bg_img.jpg")] bg-cover bg-center'>
       <Realbar></Realbar>
       <Header></Header>


    </div>
  )
}

export default Home
