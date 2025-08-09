import React from "react";
import Container from "../layout/Container";
import Stars from "../../assets/stars.png";
import { IoIosStar } from "react-icons/io";
import AboutSlider from "../slider/AboutSlider";

const Testimonial = () => {
  return (
    
    
      <div className=" bg-bgSecondary pt-[200px] pl-[257px] pb-[193px] ">
        <Container>
          <div className=" flex gap-[109px] ">
            <div>
              <div>
                <h2 className=" w-[594px] font-primary font-bold text-[46px] leading-[58px] ">
                  {" "}
                  What they are talking about us?
                </h2>
                <p className=" w-[503px] mt-5 mb-10 font-secondary  text-[18px] text-paraColor leading-32px ">
                  testimonials are evidence of customers talking about your
                  product or service in their own words. At their best, they are
                  authentic, descriptive.
                </p>
                <a className="font-secondary font-medium text-lg text-white bg-primary rounded-[6px]  px-12 py-5 ">
                  Get Started
                </a>
              </div>
              <div className=" w-[350px] mt-[89px] ">
                <img src={Stars} alt="" />
              </div>
            </div>

            <div>
              <AboutSlider></AboutSlider>
            </div>
          </div>
        </Container>
      </div>
    
  );
};
export default Testimonial;
