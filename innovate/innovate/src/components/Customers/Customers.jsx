import React from "react";
import Container from "../layout/container";
import SecBg from "../../assets/secbg.png";
import Work from "../../assets/work.png";

const Customers = () => {
  return (
    <div>
      <Container>
        <div
          className=" relative bg-cover bg-no-repeat bg-center py-[85px] rounded-[40px]   "
          style={{ backgroundImage: `url(${SecBg})` }}
        >
          <div className=" absolute left-[41px] bottom-0 ">
            <img src={Work} alt="" className=" w-[686px] " />
          </div>
          <div className="ml-[732px]">
            <div>
              <h1 className="w-[554px] font-primary font-bold text-[44px] text-white   ">
                Trusted by 35,000+ happy customers.
              </h1>
            </div>
            <div className="flex gap-[40px] ">
              <div>
                <h2 className=" w-[115px] mt-[64px]  font-primary font-black text-[44px] text-white leading-[54px]  ">
                  720+
                </h2>
                <p className="  w-[176px] mt-[12px] font-secondary font-medium text-[18px] text-white leading-[32px] ">
                  Over 500 business powered with us
                </p>
              </div>
              <div>
                <h2 className=" w-[71px] mt-[64px]  font-primary font-black text-[44px] text-white leading-[54px]  ">
                    4.9
                </h2>
                <p className=" w-[176px] mt-[12px] font-secondary font-medium text-[18px] text-white leading-[32px]">Rating on google play and app store</p>
              </div>
              <div>
                <h2 className=" w-[109px] mt-[64px]  font-primary font-black text-[44px] text-white leading-[54px]">
                    200+
                </h2>
                <p className=" w-[176px] mt-[12px] font-secondary font-medium text-[18px] text-white leading-[32px]">
                    Easily integrate with your favorite apps
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Customers;
