import React from 'react'
import { useState } from 'react'
import Navigaiton from './Navigaiton'
import SearchBox from './Search-box'
import FollowUs from './FollowUs'
import HedearSlider from './HedearSlider'
export default function Header() {
  const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')
  return (
    <>
    <header className=' pb-10 bg-cover bg-center '
     style={{backgroundImage : `linear-gradient(to bottom ,rgb(30,41,59,90%), rgb(30,41,59,30%),rgb(30,41,59, 50%)),url(${bgImage})`}}>
   <div className='max-w-5xl px-4 m-auto pt-4 md:pt-10'>
    <Navigaiton/>
    <SearchBox/>
    <FollowUs/>
    <HedearSlider setBgImage={setBgImage}/>
    
   </div>
    </header>

    </>

  )
}
