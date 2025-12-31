import React from 'react'
import MoviesListSlider from '../main/MoviesListSlider';

export default function MoviesList() {
      const movies = [
    {
      id: 1,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/ba876645-60c1-4d36-aa49-ba9a3dc75669.jpg",
    },
    { id: 2, src: "https://d3c3ws7andfulm.cloudfront.net/posters/d3710d3d-8c77-42ea-a246-79685830d9b5.jpg" },
    {
      id: 3,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/a18845e1-283a-43b3-a70b-9896658df57d.jpg",
    },
    {
      id: 4,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/9379b469-222d-45bf-be50-cb6e14d1f2a8.jpg",
    },
    {
      id: 5,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/dc79cbe0-b912-48bf-8bd2-f1abb429f6f9.jpg",
    },
    {
      id: 6,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/7275c26e-62a0-484d-89f4-be5b218d1842.jpg",
    },
    {
      id: 7,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/5681bc0d-80f1-483a-b3e8-fdc9840aea30.jpg",
    },
    {
      id: 8,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/ce91f7ca-8c94-46ec-b444-20365b41c633.jpg",
    },
    {
      id: 9,
      src: "https://d3c3ws7andfulm.cloudfront.net/posters/07e9de5e-8c06-4870-b226-7beee58a2811.jpg",
    },
    { id: 10, src: "https://d3c3ws7andfulm.cloudfront.net/posters/dce6dafd-0f78-40a0-99db-1a833f8311da.jpg" },
  ];
  return (
    <div className='w-full  relative lg:mt-14 '>
      <div className=' lg:absolute lg:right-15 '>
      <h3 className='text-2xl md:text-3xl text-slate-200 text-center lgtext-start' >Wat's Pupular</h3>
      <ul className=' 
      flex flex-col gap-2 lg:gap-3 mt-4 mb-8 ml-4 md:flex-row lg:flex-col md:justify-center md:gap-8 text-amber-200 md:text-lg'>
        <li><a href="#"><span className='font-bold'>#</span>Streaming</a></li>
        <li><a href="#"><span className='font-bold'>#</span>On TV</a></li>
        <li><a href="#"><span className='font-bold'>#</span>For Rent</a></li>
        <li><a href="#"><span className='font-bold'>#</span>In Theatres</a></li>
      </ul>
    </div > 

      <div className=' lg:pl-10 lg:w-[38rem]' >
        <MoviesListSlider movies={movies}/>
        </div> 
    </div>

  
  )
}
