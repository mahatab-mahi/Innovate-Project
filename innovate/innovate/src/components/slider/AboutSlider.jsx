import React from "react";
import { IoIosStar } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "gray" , color:"black" , border:0 }}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "gray" ,color:"black" ,justifyContent:"center" , alignItems:"center"  }}
      onClick={onClick}
    />
  );
}

const AboutSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  return (
    <>
      <div className=" w-full max-w-[687px] ">
        <Slider {...settings}>
          <div>
            <div className=" relative shadow-box pt-[64px] pb-[50px] px-[60px] bg-white rounded-[20px] w-[687px] h-[346px] mt-[107px] mb-[34px]">
              <div className=" absolute top-[-80px] left-[48px]  w-[124px] h-[124px] rounded-full bg-[#C4C4C4] outline-[10px] outline-[#F7F7FC] drop-shadow-2xl "></div>

              <p className=" w-[567px]  font-secondary  text-[22px] text-[#CCCCCC] leading-[44px] ">
                “Wow. Amazing company amazing Expert Manager. They know how to
                get things done when it comes to online trading.{" "}
              </p>
              <div className=" flex items-center justify-between ">
                <div>
                  <h6 className=" w-[126x] mt-[37px] font-primary font-bold text-[24px] leading-36px ">
                    Robert Fox
                  </h6>
                  <p className="w-[120px] mt-[4px] font-secondary  text-[16px] text-[#30344E] leading-[26px]  ">
                    Digital Marketer
                  </p>
                </div>
                <div className=" flex ">
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                </div>
              </div>
            </div>
          </div>
            <div>
            <div className=" relative shadow-box pt-[64px] pb-[50px] px-[60px] bg-white rounded-[20px] w-[687px] h-[346px] mt-[107px] mb-[34px]">
              <div className=" absolute top-[-80px] left-[48px]  w-[124px] h-[124px] rounded-full bg-[#C4C4C4] outline-[10px] outline-[#F7F7FC] drop-shadow-2xl "></div>

              <p className=" w-[567px]  font-secondary  text-[22px] text-[#CCCCCC] leading-[44px] ">
                “Wow. Amazing company amazing Expert Manager. They know how to
                get things done when it comes to online trading.{" "}
              </p>
              <div className=" flex items-center justify-between ">
                <div>
                  <h6 className=" w-[126x] mt-[37px] font-primary font-bold text-[24px] leading-36px ">
                    Robert Fox
                  </h6>
                  <p className="w-[120px] mt-[4px] font-secondary  text-[16px] text-[#30344E] leading-[26px]  ">
                    Digital Marketer
                  </p>
                </div>
                <div className=" flex ">
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                </div>
              </div>
            </div>
          </div>
            <div>
            <div className=" relative shadow-box pt-[64px] pb-[50px] px-[60px] bg-white rounded-[20px] w-[687px] h-[346px] mt-[107px] mb-[34px]">
              <div className=" absolute top-[-80px] left-[48px]  w-[124px] h-[124px] rounded-full bg-[#C4C4C4] outline-[10px] outline-[#F7F7FC] drop-shadow-2xl "></div>

              <p className=" w-[567px]  font-secondary  text-[22px] text-[#CCCCCC] leading-[44px] ">
                “Wow. Amazing company amazing Expert Manager. They know how to
                get things done when it comes to online trading.{" "}
              </p>
              <div className=" flex items-center justify-between ">
                <div>
                  <h6 className=" w-[126x] mt-[37px] font-primary font-bold text-[24px] leading-36px ">
                    Robert Fox
                  </h6>
                  <p className="w-[120px] mt-[4px] font-secondary  text-[16px] text-[#30344E] leading-[26px]  ">
                    Digital Marketer
                  </p>
                </div>
                <div className=" flex ">
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                  <IoIosStar className="w-[27px] h-[27px] rounded=[1px] text-[#FFC34C] gap-[4px]" />
                </div>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </>
  );
};

export default AboutSlider;
