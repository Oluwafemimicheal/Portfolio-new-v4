import { ArrowUpLeftFromSquareIcon, ArrowUpRight, ArrowUpRightFromSquareIcon, Lock, Wifi } from 'lucide-react'
import React from 'react'
import { FaGithub, FaReact } from 'react-icons/fa6'

const ProjectCard = () => {
  return (
    <div className='flex lg:flex-row flex-col border h-auto lg:h-130 border-bg-gray-500/5 rounded-lg shadow overflow-hidden mb-10 relative'>

      {/* Project view  */}
      <div className='flex-3 hidden lg:flex flex-col border-r bg-gray-500/5'>

        {/* Top bar */}
        <div className='bg-gray-500/5 py-3 px-5 hidden lg:flex justify-between items-center'>
          <div className='flex items-center gap-2'>
            <div className='w-3 h-3 rounded-full bg-red-500'></div>
            <div className='w-3 h-3 rounded-full bg-orange-500'></div>
            <div className='w-3 h-3 rounded-full bg-green-500'></div>

            <p className='ml-3 text-xs font-mono text-foreground'>SYS-01</p>
          </div>

          <div className='bg-gray-200/5 py-1.5 px-4 rounded-md'>
            <span className='flex items-center gap-2 font-mono'><Lock size={13} color='orange' /> <p className='text-sm text-muted-foreground'>https:// <b className='text-foreground'>michacademy.vercel.app</b></p></span>
          </div>


          <div className='flex items-center gap-1'>
            <div className='w-3 h-3 bg-orange-500 rounded-full'><div className='w-3 h-3 bg-orange-500 rounded-full animate-ping'></div></div>
            <p className='font-mono text-orange-500'>Live</p>
          </div>
        </div>

        {/* Project image */}
        <div className='grow relative'>
          <div className='w-full h-full hover:bg-black/10 flex justify-center items-center group transition'>
            <button className='flex items-center gap-1 group-hover:opacity-100 opacity-0 bg-orange-400 text-xs p-2 rounded-md cursor-pointer shadow'>
              <ArrowUpLeftFromSquareIcon size={14} /> Insect Architecture & specs
            </button>
          </div>
          <div className='absolute left-5 top-5 space-x-3 text-[10px] font-semibold'>
            <button className='uppercase py-1.5 px-2 bg-gray-500/5 rounded-sm'>Web</button>
            <button className='uppercase py-1.5 px-2 bg-orange-500 rounded-sm'>featured system</button>

          </div>
        </div>

        {/* Bottom bar */}
        <div className='hidden lg:flex justify-between items-center bg-gray-500/5 p-3 px-5'>

          <div className='flex items-center gap-2 font-mono'>
            <Wifi size={14} color='orange' />
            <p className='text-xs text-muted-foreground'>Protocol: HTTPS // REST / API</p>
          </div>

          <div>
            <p className='text-xs text-muted-foreground font-mono'>200 OK . 18ms</p>
          </div>
        </div>

      </div>

      {/* Project details */}
      <div className='flex-2 bg-gray-500/5 backdrop-blur-xs p-3 lg:p-5 space-y-4'>

        <div className='flex justify-between items-center uppercase text-xs'>
          <h4 className='text-orange-500 font-semibold'>Frontend Architecture</h4>
          <p className='font-mono text-muted-foreground'>Priority: #1</p>
        </div>

        <div>
          <h2 className='font-bold text-lg lg:text-2xl'>Client Trust</h2>
          <p className='text-muted-foreground text-sm'>Developed a full-stack SaaS platform for freelancers to manage clients, track projects, and monitor revenue. Built with React and Node.js, featuring secure email verification, dynamic data visualization, and automated workflows.</p>
        </div>

        <div className='border-y border-orange-500/30 py-5 space-y-5'>
          <div className='space-y-2'>
            <p className='text-[12px] font-mono uppercase text-muted-foreground'>01. Interface & Client</p>

            <div className='flex flex-wrap gap-2'>
              {
                [1, 2, 3, 4].map((data, index) => (
                  <div key={index} className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'>
                    <FaReact />
                    <p>React</p>
                  </div>
                ))
              }
            </div>
          </div>

          <div className='space-y-2'>
            <p className='text-[12px] font-mono uppercase text-muted-foreground'>02. Api & Services</p>

            <div className='flex flex-wrap gap-2'>
              {
                [1, 2, 3, 4].map((data, index) => (
                  <div key={index} className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'>
                    <FaReact />
                    <p>React</p>
                  </div>
                ))
              }
            </div>
          </div>

          <div className='space-y-2'>
            <p className='text-[12px] font-mono uppercase text-muted-foreground'>03. Data & Infrastructure</p>

            <div className='flex flex-wrap gap-2'>
              {
                [1, 2, 3, 4].map((data, index) => (
                  <div key={index} className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'>
                    <FaReact />
                    <p>React</p>
                  </div>
                ))
              }
            </div>
          </div>


        </div>


        <div>
          <div className='my-5 flex items-center gap-2'>
            <button className='bg-orange-500 text-foreground flex items-center gap-2 py-1.5 px-2 rounded-md text-xs cursor-pointer hover:-translate-y-0.5 transition-all'>Launch Live App <ArrowUpRightFromSquareIcon size={14} /></button>
            <button className='bg-gray-100/5 text-foreground flex items-center gap-2 py-1.5 px-2 rounded-md text-xs cursor-pointer hover:-translate-y-0.5 transition-all'><FaGithub size={14} /> Repository </button>
          </div>

          <button className='text-xs flex items-center gap-2 text-orange-500 hover:-translate-y-0.5 transition-all cursor-pointer'>Spec & Deep Live <ArrowUpRight size={14} /></button>
        </div>

      </div>

    </div>
  )
}

export default ProjectCard
