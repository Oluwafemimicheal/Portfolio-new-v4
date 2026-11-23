import { Button } from '@/components/ui/button'
import { Calendar, Timeline } from 'lucide-react'
import React from 'react'

const CourseCard = () => {
  return (
    <div className='w-full border border-muted rounded-md h-65 overflow-hidden'>
      <div className='h-35 w-full bg-blue-950'>
      </div>

      <div className='space-y-2 p-2'>
        <div>
          <h3 className='text-sm font-semibold'>Web Development</h3>
          <p className='text-[0.7rem] text-muted-foreground'>Build Real-world Web application</p>
        </div>
        <div className='flex items-center justify-between'>
          <span className='flex items-center text-xs text-muted-foreground'><Timeline size={10} />Duration:</span>
          <span className='flex items-center text-xs text-muted-foreground'>6 Month <Calendar size={10} /></span>
        </div>
        <Button variant='secondary' size='xs' className={"w-full p-4"}>Update Course</Button>

      </div>
    </div>
  )
}

export default CourseCard
