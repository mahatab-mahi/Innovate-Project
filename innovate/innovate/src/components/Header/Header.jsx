import React from 'react'
import banner from '../../assets/banner.png'

const Header = ({children}) => {
  return (
    <div className='bg-cover bg-no-repeat bg-center h-[1064px] '
    style={
         {
            backgroundImage : `url(${banner})`
         }
    }
    
    
    >
        {children}
      
    </div>
  )
}


export default Header
