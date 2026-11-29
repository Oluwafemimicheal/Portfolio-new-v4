import { Calendar } from 'lucide-react'
import React from 'react'

const AcCard = ({ academyData, cardScroll }) => {
  return (
    <div className={`${cardScroll} flex items-start gap-3 h-auto w-full`}>
      <div className='w-full bg-gray-500/5 border border-gray-500/10 hover:border-orange-500/40 rounded-2xl p-5 h-auto hover:bg-orange-500/10 transition-all shadow flex flex-col gap-5'>

        {/* heading */}
        <header className='flex justify-between items-start gap-10'>
          <div>
            <h2 className='text-lg font-bold'>{academyData?.academyName}</h2>
            <p className='font-semibold text-orange-500 text-sm'>{academyData?.certification}</p>
          </div>


          <div className='bg-orange-500/30 rounded-md px-2 py-0.5 text-xs mt-2 flex gap-1 items-center'>
            <p>{academyData?.date}</p>
          </div>
        </header>

        <div>
          <p className='text-sm text-muted-foreground'>{academyData?.desc}</p>
        </div>
      </div>
    </div>
  )
}

export default AcCard
