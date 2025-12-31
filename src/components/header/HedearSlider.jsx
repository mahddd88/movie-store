import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function HedearSlider({ setBgImage }) {
  const slides = [
    {
      id: 1,
      src: "https://cdn.git-clouds.com/images/cover/32/32843349_mid.jpg",
    },
    { id: 2, src: "https://cdn.git-clouds.com/images/cover/26/26750774.jpg" },
    {
      id: 3,
      src: "https://cdn.git-clouds.com/images/cover/32/32944883_mid.jpg",
    },
    {
      id: 4,
      src: "https://cdn.git-clouds.com/images/cover/70/7097896_b4_675071.jpg",
    },
    { id: 5, src: "https://cdn.git-clouds.com/images/cover/14/1469304.jpg" },
  ];
  return (
    <div className="mt-12   m-auto  ">
      <Swiper  
        centeredSlides={false}
        autoplay={{ delay: 2000 }}
        modules={[Autoplay, Pagination, Navigation]}
        loop
        className="flex items-center"
        breakpoints={{
          280: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
           780: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
        }}
      >
        {slides.map((slide) => {
          if(slide){
            
          }
          return (
            <SwiperSlide
              onMouseOver={(e) => setBgImage(slide.src)}
              key={slide.id}
            >
              <img src={slide ?slide.src:'erorr'} className="w-full rounded" />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
