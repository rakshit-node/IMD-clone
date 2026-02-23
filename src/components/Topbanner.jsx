import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import bannerimage from "/src/banner.jpg";
import { Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';

const BasicCarousel = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={50}
      slidesPerView={1} 
      autoplay={{delay: 5000, // 3000ms = 3 seconds between slides
        disableOnInteraction: false,}}
      onSwiper={(swiper) => console.log('Swiper instance:', swiper)}
    >
      <SwiperSlide><div
            style={{
              backgroundImage: `url(${bannerimage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "500px",
              width: "100%",
            }}
          ></div></SwiperSlide>
      <SwiperSlide><div
            style={{
              backgroundImage: `url(https://4kwallpapers.com/images/walls/thumbs_3t/24826.jpg)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "500px",
              width: "100%",
            }}
          ></div></SwiperSlide>
      <SwiperSlide><div
            style={{
              backgroundImage: `url(https://images.alphacoders.com/100/thumb-1920-1002901.jpg)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "500px",
              width: "100%",
            }}
          ></div></SwiperSlide>
    </Swiper>
  );
};

export default BasicCarousel;