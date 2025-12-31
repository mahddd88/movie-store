import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import MovieCard from "../Movies/MovieCard";

export default function MoviesListSlider({movies}) {

 const navigation = window.innerWidth>"780" ?true : false
  return (
      <Swiper  
      direction={'horizontal'}
      slidesPerView={'auto'}
      centeredSlidesBounds={true}
      centeredSlides={true}
        navigation={navigation}
        autoplay={{ delay: 2400 }}
        loop
         grabCursor={true}
        keyboard={{
          enabled: true,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className=" mySwiper"
        breakpoints={{
          280: {
            slidesPerView: 4,
            spaceBetween: 5,
            slidesPerGroup: 2,
          },
          640: {
            slidesPerView: 4,
            spaceBetween: 10,
            slidesPerGroup: 2,
          },
           780: {
            slidesPerView: 4,
            spaceBetween: 10,
            slidesPerGroup: 2,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 10,
            slidesPerGroup:2
          },
        }}
      >
        {movies.map((movie) => {
          return (
            <SwiperSlide
              key={movie.id}
            >
             <MovieCard img={movie.src} />
            </SwiperSlide>
          );
        })}
      </Swiper>


  );
}
