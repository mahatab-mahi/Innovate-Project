import { FaGoogle } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { BsFillSendFill } from "react-icons/bs";

import Logo from "../../assets/logoo.png";
import Container from "../layout/Container";

export default function Footer() {
  return (
    <footer className=" bg-[#F7F7FC] pt-[262px] ">
      <Container>
        <div className="flex  mt-[124px] " >
          <div className=" w-[263px] ">
            <div className="w-[111px] ">
              <img src={Logo} alt="" />
            </div>
            <div className="w-[263px] mt-[26px] ">
              <p className="font-secondary text-[16px] font-medium leading-[28px] text-paraColor ">
                Build a modern and creative website with Innovate.
              </p>
            </div>
            <div className=" flex gap-[6px] mt-[24px] ">
              <div className="flex h-[42px] w-[42px] rounded-full bg-[#EEEEEE] items-center justify-center">
                <FaGoogle />
              </div>
              <div className="flex h-[42px] w-[42px] rounded-full bg-[#EEEEEE] items-center justify-center">
                <FaTwitter />
              </div>
              <div className="flex h-[42px] w-[42px] rounded-full bg-[#EEEEEE] items-center justify-center">
                <FaInstagram />
              </div>
              <div className="flex h-[42px] w-[42px] rounded-full bg-[#EEEEEE] items-center justify-center">
                <FaLinkedin />
              </div>
            </div>
          </div>
          <div className=" ml-[199px] flex items-baseline">
            <div className="product">
              <ul>
                <li className=" w-[68px] mt-5 font-secondary text-[18px] leading-[32px] font-medium text-titleColor ">
                  Product
                </li>
                <li className="w-[103px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Landingpages
                </li>
                <li className="w-[50px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Pricing
                </li>
                <li className="w-[61px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Benefits
                </li>
                <li className="w-[64px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Features
                </li>
              </ul>
            </div>
            <div className="company ml-[84px]">
              <ul>
                <li className=" w-[83px] mt-[18] font-secondary text-[18px] leading-[32px] font-medium text-titleColor ">
                  Company
                </li>
                <li className="w-[46px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  About
                </li>
                <li className="w-[102px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Privacy Policy
                </li>
                <li className="w-[146px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Terms & Conditions
                </li>
                <li className="w-[62px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Partners
                </li>
                <li className="w-[61px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Contact
                </li>
              </ul>
            </div>
            <div className="Resources ml-[81px] ">
              <ul>
                <li className=" w-[89px] mt-5 font-secondary text-[18px] leading-[32px] font-medium text-titleColor ">
                  Resources
                </li>
                <li className="w-[162px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Guides and resources
                </li>
                <li className="w-[32px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Blog
                </li>
                <li className="w-[38px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Tools
                </li>
                <li className="w-[60px] mt-3  font-secondary text-[16px] leading-[26px] text-paraColor">
                  Support
                </li>
              </ul>

            </div>
            <div className="ml-[83px] ">
              <h2 className=" w-[166px]  font-secondary text-[18px] leading-[32px] font-medium text-titleColor">Get Latest Updates</h2>
              <p  className="w-[285px] mt-[18-x]  font-secondary text-[16px] leading-[26px] text-paraColor">Subscribe to our newsletter and get many interesting things every week</p>
              <div className=" relative border-[1px] mt-[32px] items-center rounded-[5px] border-[#D2D2D2] bg-[#F7F7FC] pt-[16px] pb-[12px] pl-[18px] ">
                <input type="email" placeholder=" Your Email Address"
                className="w-[115px] text-[12px] font-secondary text-[#A1A2A3] " />
                <div className=" absolute top-[5px] right-[5px] h-9 w-9 border-[#D2D2D2] rounded-[6px] bg-[#3639A4] flex items-center justify-center ">
                    <BsFillSendFill className=" h-[13px] w-[13px] text-white " />

                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-[86px] ">
          <hr className="text-[#D2D2D2] bordr-[4px] " />
          <p className="mt-6 mb-[30px] w-[247px] text-14 leading-5 font-secondary text-paraColor ">© 2024 Innovate - All Right Reserved</p>
        </div>
      </Container>
    </footer>
  );
}
