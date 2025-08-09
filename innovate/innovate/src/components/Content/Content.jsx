import React from "react";
import Group from "../../assets/group.png"
import Assign from "../../assets/assign.png";
import Monitor from "../../assets/monitor.png";
import Pertect from "../../assets/pertect.png";
import Container from "../layout/container";
import { FaLongArrowAltRight } from "react-icons/fa";


const Content = () => {
  return (
    <div className=" my-[140px] ">
      <Container>
        <div>
          <p className="w-[121px] m-auto font-secondary font-medium text-[20px] text-[#FF7364]  ">
            Our Services
          </p>
          <h2 className="w-[304px] m-auto font-primary font-bold text-titleColor text-[46px] leading-[58px] ">
            How It Works
          </h2>
        </div>
        <div className=" mt-[80px] flex gap-[30px]  ">
          <div className=" w-[320px] pt-[30px] pb-[36px] border border-[#DCE7FE] rounded-[20px] group hover:bg-primary group-hover:border-primary ">
            
            <div className=" w-[92px] h-[92px] mt-9 ml-9 rounded-full bg-[#FAEAE8] text-center flex items-center justify-center ">
              <img src={Group} alt="" className="  m-auto " />
            </div>
            <div>
                <h2 className="w-[258px] mt-[26px] ml-[36px]  font-primary font-bold text-titleColor group-hover:text-white  text-[22px] leading-[34px]">Plan Product Roadmap</h2>
                <p className="w-[258px] mt-[8px] ml-[36px] font-secondary text-[16px] text-paraColor group-hover:text-white leading-[26px] ">A product roadmap is a shared source of truth that outlines the vision, direction, priorities</p>
            </div>
            <div className=" flex items-center  gap-[6px] mt-[26px] ml-[36px] " >
                <a className=" font-secondary font-medium text-primary group-hover:text-white text-[16px] leading-[26px]  ">Read More</a>
                <FaLongArrowAltRight className=" w-5 text-primary group-hover:text-white " />
            </div>
          </div>
             <div className=" w-[320px] pt-[30px] pb-[36px] border border-[#DCE7FE] rounded-[20px] group hover:bg-primary ">
            
            <div className=" w-[92px] h-[92px] mt-9 ml-9 rounded-full bg-[#E8F2FA] text-center flex items-center justify-center ">
              <img src={Assign} alt="" className="  m-auto " />
            </div>
            <div>
                <h2 className="w-[258px] mt-[26px] ml-[36px]  font-primary font-bold text-titleColor group-hover:text-white text-[22px] leading-[34px]">Assign Any Work</h2>
                <p className="w-[258px] mt-[8px] ml-[36px] font-secondary text-[16px] text-paraColor group-hover:text-white leading-[26px] ">Work assignment or job assignment is allocating work to work centers or appropriate </p>
            </div>
            <div className=" flex items-center  gap-[6px] mt-[26px] ml-[36px] " >
                <a className=" font-secondary font-medium text-primary group-hover:text-white text-[16px] leading-[26px]  ">Read More</a>
                <FaLongArrowAltRight className=" w-5 text-primary group-hover:text-white " />
            </div>
          </div>
             <div className=" w-[320px] pt-[30px] pb-[36px] border border-[#DCE7FE] group hover:bg-primary rounded-[20px] ">
            
            <div className=" w-[92px] h-[92px] mt-9 ml-9 rounded-full bg-[#E8FAF0]  text-center flex items-center justify-center ">
              <img src={Monitor} alt="" className="  m-auto " />
            </div>
            <div>
                <h2 className="w-[258px] mt-[26px] ml-[36px]  font-primary font-bold text-titleColor group-hover:text-white text-[22px] leading-[34px]">Monitor Work Progress</h2>
                <p className="w-[258px] mt-[8px] ml-[36px] font-secondary text-[16px] text-paraColor group-hover:text-white leading-[26px] ">Monitor Work ProgressKeeping records and monitoring activities helps people see progress </p>
            </div>
            <div className=" flex items-center  gap-[6px] mt-[26px] ml-[36px] " >
                <a className=" font-secondary font-medium text-primary group-hover:text-white text-[16px] leading-[26px]  ">Read More</a>
                <FaLongArrowAltRight className=" w-5 text-primary group-hover:text-white " />
            </div>
          </div>
             <div className=" w-[320px] pt-[30px] pb-[36px] border border-[#DCE7FE] group hover:bg-primary rounded-[20px] ">
            
            <div className=" w-[92px] h-[92px] mt-9 ml-9 rounded-full bg-[#E8F2FA] text-center flex items-center justify-center ">
              <img src={Pertect} alt="" className="  m-auto " />
            </div>
            <div>
                <h2 className="w-[258px] mt-[26px] ml-[36px]  font-primary font-bold text-titleColor group-hover:text-white text-[22px] leading-[34px]">Pertect Intergration</h2>
                <p className="w-[258px] mt-[8px] ml-[36px] font-secondary text-[16px] text-paraColor group-hover:text-white leading-[26px] ">App integration, in a general sense, is the process of resources or capabilities from one application </p>
            </div>
            <div className=" flex items-center  gap-[6px] mt-[26px] ml-[36px] " >
                <a className=" font-secondary font-medium text-primary group-hover:text-white text-[16px] leading-[26px]  ">Read More</a>
                <FaLongArrowAltRight className=" w-5 text-primary group-hover:text-white " />
            </div>
          </div>
        </div>
        <div className=" w-[185px] rounded-[6px] border py-[20px] px-[48px] border-[#6241D4] mt-[80px] m-auto text-center  ">
            <button className="  text-[#3639A4]  ">View More</button>
        </div>
      </Container>
    </div>
  );
};

export default Content;
