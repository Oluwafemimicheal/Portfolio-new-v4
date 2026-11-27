import React from 'react'
import {CgArrowTopRight } from 'react-icons/cg'


const Card = ({link}) => {
  return (
    <a href={link.link} className='w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-2xl p-5 hover:bg-orange-500/10 transition-all shadow flex flex-col gap-10'>

      <div className='flex w-full justify-between items-center'>
        <div className='w-10 h-10 bg-orange-500/10 rounded-lg flex justify-center items-center'>
          {link?.icon}
        </div>


        <div className=''>
          <CgArrowTopRight  />
        </div>

      </div>


      <div>
        <h3 className='text-md font-bold'>{link?.socialName}</h3>
        <a href="#" className='text-sm text-orange-500'>{link.linkName}</a>
        <p className='text-xs text-muted-foreground'>{link?.desc}</p>
      </div>

    </a>
  )
}

export default Card
