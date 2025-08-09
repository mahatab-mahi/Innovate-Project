import React from "react";
import Ctas from "../../assets/cta.png";
import Container from "../layout/Container";
const Cta = () => {
  return (
    <div className=" mt-[309px] mb-[200px] ">
      <Container>
        <div className=" relative  ">
        <div
          className=" absolute w-full top-[-160px]  bg-cover bg-no-repeat bg-center py-[100px] rounded-[20px] items-center text-center "
          style={{ backgroundImage: `url(${Ctas})` }}
        >
          <div className=" flex justify-between items-center "> 
          <div>
            <h2 className="w-[577px] ml-[102px] font-primary font-bold text-[46px] leading-[58px] text-white">
              Don’t find the answer? contact us for any query.
            </h2>
            
          </div>
          <div className=" mr-[103px] ">
            <a className="w-[191px] font-secondary font-medium text-lg text-black px-20 py-[28px] bg-secondary rounded-[6px]">
              Try for free
            </a>
          </div>
          </div> 
        
        </div>
        
        </div>
      </Container>
    </div>
  );
};

export default Cta;
