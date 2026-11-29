import { Calendar, Map } from 'lucide-react'
import React from 'react'

const ExCard = ({ experienceData, cardScroll }) => {
  return (
    <div className={`${cardScroll} flex items-start gap-3 h-auto w-full`}>
      <div className='hidden lg:flex flex-col items-center gap-1'>
        <div className='w-5 h-5 border-2 border-gray-900/50 rounded-full bg-gray-900/20 flex justify-center items-center'>
          <div className='w-2 h-2 bg-gray-900 rounded-full'></div>
        </div>
        <div className='w-0.5 h-full bg-gray-900 rounded-2xl'>
        </div>
      </div>


      <div className='w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-2xl p-5 h-auto hover:bg-orange-500/10 transition-all shadow flex flex-col gap-5'>

        {/* heading */}
        <header className='flex justify-between flex-wrap items-start lg:gap-10 gap-2'>
          <div>
            <h2 className='text-lg font-bold'>{experienceData?.title}</h2>
            <p className='font-semibold text-orange-500 text-sm'>{experienceData?.organization}</p>
            <p className='flex items-center gap-2 text-muted-foreground text-xs mt-2'><Map size={12}/> {experienceData?.country}, {experienceData?.workType}</p>
          </div>

          {
            experienceData?.current && <div className='bg-green-300/10 border border-green-500/30 rounded-md px-2 text-xs mt-2 flex gap-2 items-center'>
              <p className='text-xs font-semibold'>Current</p>
            </div>
          }

          <div className='bg-orange-500/30 rounded-md px-2 py-0.5 text-xs mt-2 flex gap-1 items-center'>
            <Calendar size={12}/>
            <p>{experienceData?.startDate}</p>
            <p>-</p>
            <p>{experienceData?.startEnd}</p>
          </div>
        </header>

        <ul className='list-disc ml-5 space-y-2'>
          {
            experienceData?.duties.map((data, index)=>(
              <li key={index} className='text-muted-foreground text-sm'>{data}</li>
            ))
          }
        </ul>
      </div>
    </div>
  )
}

export default ExCard
