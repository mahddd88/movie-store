import React, { useEffect, useState } from "react";

export default function Navigaiton() {
  const [isOpenMenu, setisOpenMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false);

  const handelScroll =()=>{
    if(window.scrollY>window.innerHeight/7){
      setIsScrolled(true)
    }else{
      setIsScrolled(false)
    }
  }

  useEffect(()=>{
    window.addEventListener('scroll',handelScroll);
    return()=>{
      window.removeEventListener('scroll',handelScroll)
    }
  })
  return (
    <>
        <nav className={`${isScrolled?'bg-slate-900 md:fixed lg:gap-64 md:gap-26 md:top-0 md:left-0 md:right-0 md:w-full md:z-50 md:flex justify-center  ':"md:bg-transparent"} 
       transition-all duration-200 ease-in-out m-auto bg-slate-900  flex  items-center   py-5 -mx-4 -mt-6 p-4 md:m-auto  `}>
      <div className="flex md:gap-6 lg:gap-12">
        <h1 className="   text-3xl  font-bold ">
          Hyper<span className="text-red-500">Movies</span>
          <p className="md:text-[10px] text-[7px] text-center text-slate-500 font-light">Fillm Reivew</p>
        </h1>
        <ul className="hidden md:flex text-sm lg:text-base items-center uppercase md:gap-8">
          <li>
            <a href="#">Movies</a>
          </li>
          <li>
            <a href="#">Tv shows</a>
          </li>
          <li>
            <a href="#">peopel</a>
          </li>
          <li>
            <a href="#">more</a>
          </li>
        </ul>
      </div>
      <div className={`${!isScrolled?'ml-auto':'ml-0 '}`}>
        <ul className="hidden md:flex text-sm lg:text-base gap-4 uppercase">
          <li>
            <a href="#">Login</a>
          </li>
          <li>
            <a className="bg-rose-700 hover:bg-rose-600 px-4 py-2 rounded-3xl"  href="#">Sign up</a>
          </li>
        </ul>
      </div>
     <div className="md:hidden ml-auto cursor-pointer ">
      <button
       onClick={()=>setisOpenMenu(!isOpenMenu)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="32"  fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
        <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
      </svg>
      </button>
     </div>
    </nav>
    <div className={`transition-all ease-in duration-200 text-center overflow-hidden  md:hidden   -mx-4
     ${isOpenMenu ? 
     'h-62 border-t-2  border-slate-800 py-4 bg-slate-900' 
     : 'h-0'}`}>
      <ul className=" flex flex-col gap-4 text-slate-300">
        <li>
          <a href="">MOVIES</a>
        </li>
        <li>
          <a href="">TV SHOWS</a>
        </li>
        <li>
          <a href="">PEPOLE</a>
        </li>
        <li>
          <a href="">MORE</a>
        </li>
      </ul>
      <ul className="flex justify-center gap-4 mt-5 border-slate-800 items-center border-t-2 pt-4">
        <li>
            <a className="text-xl text-slate-300 " href="#">Login</a>
          </li>
          <li>
            <a className="bg-rose-700 px-4 py-2 rounded-3xl"  href="#">Sign up</a>
        </li>
      </ul>
     
    </div>
    </>

  );
}
