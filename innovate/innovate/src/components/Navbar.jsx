import React from "react";
import logo from "../assets/logo.png";
import Container from "./layout/container";


const Navbar = () => {
  return (
    <div className=" pt-[32px] ">
      <Container>
        <div className="flex justify-between items-center ">
          <div>
            <img src={logo} alt="#logo" />
          </div> 
          <div>
            <ul className="flex gap-x-[50px] items-center font-secondary text-lg font-medium text-white">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">Features</a>
              </li>
              <li>
                <a href="">Service</a>
              </li>
              <li>
                <a href="">Pages</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
            </ul>
          </div>
          <div className="flex items-center gap-x-9">
            <p className="font-secondary font-medium text-lg text-white">
              login
            </p>
            <a className="font-secondary font-medium text-lg text-black px-12 py-5 bg-secondary rounded-[6px]">
              register
            </a>
          </div>
        </div>
     </Container>
    </div>
  );
};

export default Navbar;
