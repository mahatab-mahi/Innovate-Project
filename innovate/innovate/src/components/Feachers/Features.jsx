import React from "react";
import Feature from "../../assets/feature.png";
import Container from "../layout/container";
import IconI from "../../assets/iconi.png";
import IconIII from "../../assets/iconiii.png"
import IconII from "../../assets/iconii.png"

const Features = () => {
  return (
    <div>
      <Container>
        <div className="flex justify-between  ">
          <div>
            <img src={Feature} alt="" />
          </div>

          <div className=" gap-[96px]">
            <h4 className=" w-[553px] font-primary font-bold text-[46px] leading-[58px] ">
              We provide features for your Business
            </h4>
            <div className="flex justify-between mt-[64px]">
              <div>
                <img src={IconI} alt="" className="mb-[6px] " />
                <h4 className=" w-[215px] font-bold font-primary text-titleColor text-[22px] leading-[34px]  ">
                  Fast and Easy to use
                </h4>
                <p className=" w-[220px] text-[18px] leading-[32px] font-secondary text-paraColor  ">
                  Easily to convert API with just a few clicks
                </p>
              </div>
              <div>
                <img src={IconIII} alt="" className=" mb-[6px] " />
                <h4 className=" w-[215px] font-bold font-primary text-titleColor text-[22px] leading-[34px]  ">
                  Safely Security
                </h4>
                <p className=" w-[220px] text-[18px] leading-[32px] font-secondary text-paraColor  ">
                  All customer data is encrypted
                </p>
              </div>

            </div>
             <div>
              <div className="flex justify-between mt-10 ">
               <div>
                <img src={IconII} alt="" className="  mb-[14px]  " />
                <h4 className=" w-[215px] font-bold font-primary text-titleColor text-[22px] leading-[34px]  ">
                  Get Organized
                </h4>
                <p className=" w-[220px] text-[18px] leading-[32px] font-secondary text-paraColor  ">
                  From lists to boards, organize work your way. 
                </p>
              </div>
              <div className=" mt-[138px] ml-[96px] ">
                 <a className="font-secondary font-medium text-lg text-white bg-primary rounded-[6px]  px-12 py-5 ">
              Get Started
            </a>
              </div>

               </div>

             </div>

          </div>
        </div>
      </Container>
    </div>
  );
};

export default Features;
