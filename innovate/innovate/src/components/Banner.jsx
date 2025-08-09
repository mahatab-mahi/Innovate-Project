import React from "react";
import Container from "./layout/container";
import laptop from "../assets/laptop.png";

const Banner = () => {
  return (
    <>
    
    <div className=" py-[98px] relative">
      <Container>
        <div className="text-center">
          <h1 className=" w-[769px] font-primary text-[56px] font-bold leading-[64px] text-white m-auto ">
            Get your work done with Management Tool
          </h1>
          <p className=" w-[467px] h-16 text-lg font-secondary text-white leading-4px m-auto mt-5 ">
            The world's first project management platform that connects
            everything
          </p>
          <div className="relative mt-8 mb-[98px]">
            <input
              type="text"
              className=" w-[480px] py-5 pl-6 bg-white rounded-[6px] border-0 placeholder:text-gray-500  "
              placeholder="Your business email" />
            <a className=" absolute right-[480px] top-[3px] font-secondary font-medium text-lg text-black px-7 py-[15px] bg-secondary rounded-[6px]">
              Try for free
            </a>
          </div>
        </div>
     </Container>
    </div> 
    <div className="absolute bottom-[-380px] right-[380px]  ">
      <img src={laptop} alt="" />
    </div>

   

    </>
 




  );
};

export default Banner;
