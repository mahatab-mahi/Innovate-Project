import React from 'react'
import Container from '../layout/container'
import Brandlogo from "../../assets/brandLogo.png"
import Elipis from "../../assets/elips.png"

const Intergration = () => {
  return (
  
       <div className=' relative bg-bgSecondary  mt-[55px] w-[1920px] '>
        <Container>
            <div className=' flex justify-between '>
            <div className=' pt-[173px]'>
                <p className=' w-[114px]  font-secondary text-[20px] font-medium text-[#FF7364]  '>Integrations</p>
                <h4 className='w-[587px] font-primary font-bold text-[46px] leading-[58px] mt-4px '>Easily integrate with your favorite apps</h4>
                <p className='w-[533px] mt-[20px] font-secondary text-[18px] leading-[32px] text-paraColor  '>App integration, in a general sense, is the process of bringing resources or capabilities from one application to another. As the world of apps continues to evolve, app integration is becoming expected in many contexts.</p>
                <div className=' mt-[40px] '>
                <a className="font-secondary font-medium text-lg text-white bg-primary rounded-[6px]  px-12 py-5 ">
              Get Started
            </a></div>

            </div>

            <div className=' pb-[121px] '>
                <img src={Brandlogo} alt="" className=' w-[697px] pt-[124px] ' />
            </div> 
            </div>
        </Container>
        <div >
            <img src={Elipis} alt="" className='absolute bottom-[50px] left-[100px] ' />
        </div>
          
       </div>
    
  )
}

export default Intergration
