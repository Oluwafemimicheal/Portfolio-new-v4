import { Code } from 'lucide-react'
import React from 'react'
import { CgArrowTopRight } from 'react-icons/cg'


const Card = ({ link, cardScroll }) => {
  return (
    <a href={link.link} target='_blank' className={`${cardScroll} w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-2xl p-5 hover:bg-orange-500/10 transition-all shadow flex flex-col gap-10`}>

      <div className='flex w-full justify-between items-center'>
        <div className='w-10 h-10 bg-orange-500/10 rounded-lg flex justify-center items-center'>
          {link?.icon}
        </div>


        <div className=''>
          <CgArrowTopRight />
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

export const SkillCard = ({ data, cardScroll }) => {
  return (
    <div className={`${cardScroll} w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-lg p-3 hover:bg-orange-500/10 transition-all shadow flex flex-col gap-2`}>

      <h3 className='flex items-center gap-2 font-bold'>{data.icon} {data.title}</h3>
      <p className='text-sm text-muted-foreground'>{data.desc}</p>
    </div>
  )
}

export const TechCard = ({ data, cardScroll }) => {
  return (
    <div className={`${cardScroll} w-full bg-gray-500/5 border border-gray-500/10  rounded-lg p-5 transition-all shadow flex flex-col gap-2`}>

      <div className='flex items-center gap-3 pb-5 border-b'>
        <div className='px-1 w-10 h-10 bg-orange-500/30 rounded-md flex justify-center items-center'>
          {data?.icon}
        </div>

        <div>
          <h3 className='font-bold text-foreground'>{data?.title}</h3>
          <p className='text-xs text-muted-foreground'>{data?.desc}</p>
        </div>
      </div>

      <ul className='mt-5 grid grid-cols-2 gap-5'>
        {
          data?.stack.map((data, index) => (
            <TechSkillCard key={index} data={data} />
          ))
        }
      </ul>
    </div>
  )
}

export const TechSkillCard = ({ data }) => {
  return (
    <li className='w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-lg p-2 hover:bg-orange-500/10 transition-all shadow flex items-center lg:gap-5 gap-2'>
      <div className='lg:w-10  lg:h-10 lg:bg-orange-500/30 rounded-md flex justify-center items-center'>
        {data?.stackIcon}
      </div>
      <h3 className='text-xs lg:text-md'>{data?.stackName}</h3>
    </li>
  )
}

export default Card
