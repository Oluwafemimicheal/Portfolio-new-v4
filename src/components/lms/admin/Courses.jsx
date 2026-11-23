import { Heading } from '@/index'
import React from 'react'
import CourseCard from '../common/courseCard'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'

const Courses = () => {
  return (
    <div className="w-full flex flex-col gap-10 h-full scrollbar-none overflow-hidden">
      <Heading title="Courses" />

      <div className='grow rounded-md p-5 h-full scrollbar-none overflow-y-auto space-y-5'>
        <div className='flex items-center justify-between'>
          <p className='text-muted-foreground text-sm'>Current Available Courses</p>

          <div>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size='sm'>Add Course</Button>} />
              <SheetContent showCloseButton={false} className={"bg-[#0b0c10]"}>
                <SheetHeader>
                  <SheetTitle className={"flex items-center justify-between"}>Add New Course <SheetClose><Plus size={18} className='transform rotate-45'/></SheetClose></SheetTitle>
                  <SheetDescription>New course creation</SheetDescription>
                </SheetHeader>

                <div className='px-5'>
                  <form className='space-y-3'>
                    <Input type={"text"} placeholder="Course Title"/>
                    <Input type={"text"} placeholder="Course Description"/>
                    <Input type={"text"} placeholder="Course Duration"/>
                    <Input type={"file"} className={"h-30 border-dotted flex justify-center items-center"}/>
                    <Button type="submit" className={"w-full"}>Complete</Button>
                    
                  </form>
                </div>

              </SheetContent>
            </Sheet>
          </div>
        </div>
        <div className='grid lg:grid-cols-5 md:grid-cols-2 gap-5 '>
          {
            [1, 2, 3, 4, 5, 6, 7, 8, 9].map((_, index) => (
              <CourseCard />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Courses
