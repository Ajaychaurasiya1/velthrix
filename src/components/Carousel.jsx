import React, { useContext, useEffect } from "react";
import { DataContext, getData } from "../context/DataContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import Category from "./Category";

const Carousel = () => {
  const { data, fetchAllProducts } = getData()
  console.log(data);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const SamplePrevArrow = (props) => {
    const {className, style, onClick} = props;
    return(
        <div onClick={onClick} className={`arrow ${className}`} style={{zIndex:3}}>
            <AiOutlineArrowLeft className="arrows" style={{...style, display: "block", borderRadius:"50px", background: "#f53347", color: "white", position: "absolute", padding: "2px", left: "50px"}} onMouseOver="this.style.backgroundColor=#555" />
        </div>
    )
  }

  const SampleNextArrow = (props) => {
    const {className, style, onClick} = props;
    return(
        <div onClick={onClick} className={`arrow ${className}`} style={{zIndex:3}}>
            <AiOutlineArrowRight className="arrows" style={{...style, display: "block", borderRadius:"50px", background: "#f53347", color: "white", position: "absolute", padding: "2px", right: "50px"}} />
        </div>
    )
  }

  var settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    nextArrow: <SampleNextArrow to="next" />,
    prevArrow: <SamplePrevArrow to="prev" />,
  };

  return (
    <div>
      <Slider {...settings}>
        {data?.slice(0,7).map((item, index) => {
          return (
            <div
              key={index}
              className=" bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10"
            >
              <div className=" flex gap-10 justify-center h-[600px] items-center px-4">
                <div className=" md:space-y-6 space-y-3">
                  <h2 className=" text-red-600 font-semibold font-sans text-xl">
                    Powering Your World with the Best in Electronics
                  </h2>
                  <h1 className="text-5xl font-bold uppercase line-clamp-3 md:w-[500px] text-white">
                    {item.title}
                  </h1>
                  <p className=" md:w-[500px] line-clamp-3 text-blue-50 pr-7">
                    {item.description}
                  </p>
                  <button className=" bg-linear-to-r from-red-600 to-purple-600 text-white px-4 py-4 rounded-md cursor-pointer mt-2">
                    Shop Now
                  </button>
                </div>
                <div>
                    <img src={item.image} alt={item.title} className=" rounded-full w-[450px] hover:scale-105 transition-all shadow-2xl shadow-red-400 " />
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
      <Category />
    </div>
  );
};

export default Carousel;
