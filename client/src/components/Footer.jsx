import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
        <img src={assets.camera} alt="" width={40}/>
        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @Advesh.dev | All rights reserved.</p>

        <div className='flex gap-2.5'>
            <img src={assets.twitter} alt="" width={30}/>
            <img src={assets.instagram} alt="" width={30}/>
            <img src={assets.youtube} alt="" width={30}/>

        </div>
    </div>
  )
}

export default Footer
