import React from 'react'
import { Button } from '../ui/button'
import { TrashIcon } from 'lucide-react'

const Task = () => {
  return (
    <div className='space-y-10 relative'>
      <header className='border-b py-4 sticky top-0'>
        <nav className='w-200 mx-auto flex justify-between items-center '>
          <h1 className='text-2xl font-semibold'>Task</h1>
          <Button variant='secondary'>Add New Task</Button>
        </nav>
      </header>

      <section className='w-200 mx-auto space-y-3'>

        <div className='flex justify-between items-center p-5 rounded-md shadow bg-muted/20 border'>
          <div className='space-y-2'>
            <h1 className='font-semibold text-lg'>Task 1</h1>
            <p>A Meeting with NedWilk.LTD</p>
            <p>Created Nov 12, 2026</p>
          </div>
          <Button variant='secondary' className={"cursor-pointer bg-red-600 text-white"}>
            <TrashIcon/>
          </Button>
        </div>
        <div className='flex justify-between items-center p-5 rounded-md shadow bg-muted/20 border'>
          <div className='space-y-2'>
            <h1 className='font-semibold text-lg'>Task 1</h1>
            <p>A Meeting with NedWilk.LTD</p>
            <p>Created Nov 12, 2026</p>
          </div>
          <Button variant='secondary' className={"cursor-pointer bg-red-600 text-white"}>
            <TrashIcon/>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Task
