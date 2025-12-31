import React from 'react'

export default function SearchBox() {
  return (
  <section className=' md:mt-10 mt-4 text-slate-300'>
    <div className='relative'>
   <input placeholder='Search for a movie , TV show or celebrity that you are looking for'
    type="text"
    className=' bg-slate-700 w-full text-md md:p-2 py-2  border-3 rounded-md
    outline-none border-slate-900 placeholder:text-sm placeholder:text-slate-500 placeholder:p-2' />
    <svg className='text-white absolute right-2 bottom-2 md:right-2 md:bottom-2'
    xmlns="http://www.w3.org/2000/svg" 
    width="28" height="28"  
    fill="currentColor" 
    viewBox="0 0 24 24" >
    <path d="m18,10c0-4.41-3.59-8-8-8S2,5.59,2,10s3.59,8,8,8c1.85,0,3.54-.63,4.9-1.69l5.1,5.1,1.41-1.41-5.1-5.1c1.05-1.36,1.69-3.05,1.69-4.9Zm-14,0c0-3.31,2.69-6,6-6s6,2.69,6,6-2.69,6-6,6-6-2.69-6-6Z"></path>
  </svg>
    </div>
  </section>
  )
}
