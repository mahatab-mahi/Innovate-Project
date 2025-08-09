import React from "react";
import Container from "./layout/container";
import Icon from "../assets/icon.png";
import Icon2 from "../assets/icon-2.png"
import Icon3 from "../assets/icon-3.png"

const Platform = () => {
  return (
    <div className="pt-[336px] pb-[160px] ">
      <Container>
        <div className="px-[60px] ">
          <div className="flex justify-between">
            <h1 className=" w-[504px] leading-[58px] font-primary font-bold text-[46px] text-titleColor ">
              How simple is it to use our platform?
            </h1>
            <p className="  w-[530px] leading-[32px] font-secondary text-[18px] text-paraColor ">
              This Innovate Con guide explores the most popular platforms and
              walks you through how to use them to grow your business.
            </p>
          </div>
          <div className="flex justify-between ">
            <div className=" flex flex-col justify-center w-[300px] text-center mt-[116px]">
              <img src={Icon} alt="" className=" w-[110px] m-auto  " />
              <h4 className=" w-[300px] pt-[26px] pb-3 font-primary text-titleColor font-bold leading-9 text-[24px] ">
                Login or sign up to be able use our platform
              </h4>
              <p className=" w-[300px] font-secondary text-paraColor text-[18px] leading[32px] ">
                This quickstart shows you how to use Identity Platform to sign
                in a user with an email and password.{" "}
              </p>
            </div>
            <div className=" flex flex-col justify-center w-[300px] text-center mt-[116px]">
              <img src={Icon2} alt="" className=" w-[110px] m-auto  " />
              <h4 className=" w-[300px] pt-[26px] pb-3 font-primary text-titleColor font-bold leading-9 text-[24px] ">
                Connect your website with just a few click
              </h4>
              <p className=" w-[300px] font-secondary text-paraColor text-[18px] leading[32px] ">
               Once your website is online, you can configure it, I will show you how to put your website online
              </p>
            </div>
            <div className=" flex flex-col justify-center w-[300px] text-center mt-[116px]">
              <img src={Icon3} alt="" className=" w-[110px] m-auto  " />
              <h4 className=" w-[300px] pt-[26px] pb-3 font-primary text-titleColor font-bold leading-9 text-[24px] ">
                Take some sales data that you want
              </h4>
              <p className=" w-[300px] font-secondary text-paraColor text-[18px] leading[32px] ">
                Sell your data directly: The most straightforward method is to sell your data directly to another
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Platform;
