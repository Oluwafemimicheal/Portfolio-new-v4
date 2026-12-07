import { ArrowUpLeftFromSquareIcon, ArrowUpRight, ArrowUpRightFromSquareIcon, Lock, Wifi } from 'lucide-react'
import React from 'react'
import { FaCode, FaGithub, FaReact } from 'react-icons/fa6'
import projectDefault from "../../assets/Asset 2.png"
import { cn } from 'cn'

const ProjectCard = ({ project, mode }) => {
  return (
    <div className={cn(mode ? 'h-auto' : 'lg:h-130', 'flex lg:flex-row flex-col border h-auto border-bg-gray-500/5 rounded-lg shadow overflow-hidden relative')}>

      {/* Project view  */}
      {
        !mode && <div className={cn('flex-3 hidden lg:flex flex-col border-r bg-gray-500/5')}>

          {/* Top bar */}
          <div className='bg-gray-500/5 py-3 px-5 hidden lg:flex justify-between items-center'>
            <div className='flex items-center gap-2'>
              <div className='w-3 h-3 rounded-full bg-red-500'></div>
              <div className='w-3 h-3 rounded-full bg-orange-500'></div>
              <div className='w-3 h-3 rounded-full bg-green-500'></div>

              <p className='ml-3 text-xs font-mono text-foreground'>SYS-{project?.priorityLevel}</p>
            </div>

            <div className='bg-gray-200/5 py-1.5 px-4 rounded-md'>
              <a href={project?.liveLink} className='flex items-center gap-2 font-mono'><Lock size={13} color='orange' /> <p className='text-sm text-muted-foreground'>https://<b className='text-foreground'>{project?.liveLink.replace("https://", "")}</b></p></a>
            </div>


            <div className='flex items-center gap-1'>
              <div className='w-3 h-3 bg-orange-500 rounded-full'><div className='w-3 h-3 bg-orange-500 rounded-full animate-ping'></div></div>
              <p className='font-mono text-orange-500'>Live</p>
            </div>
          </div>

          {/* Project image */}
          <div className='grow relative flex justify-center items-center overflow-hidden'>
            <div className='absolute top-0 left-0 w-full h-full hover:bg-black/10 flex justify-center items-center group transition z-10'>
              <button className='flex items-center gap-1 group-hover:opacity-100 opacity-0 bg-orange-400 text-xs p-2 rounded-md cursor-pointer shadow'>
                <ArrowUpLeftFromSquareIcon size={14} /> Insect Architecture & specs
              </button>
            </div>
            <div className='absolute left-5 top-5 space-x-3 text-[10px] font-semibold z-10'>
              <button className='uppercase py-1.5 px-2 bg-gray-500/5 rounded-sm'>Web</button>
              <button className='uppercase py-1.5 px-2 bg-orange-500 rounded-sm'>featured system</button>
            </div>

            <div className='w-full h-full overflow-hidden flex justify-center items-center scale-125'>
              <img src={project?.image === "" ? projectDefault : project?.image} alt={project?.projectName} />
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
      }


      {/* Project details */}
      <div className='flex-2 bg-gray-500/5 backdrop-blur-xs p-5 space-y-4'>

        <div className='flex justify-between items-center uppercase text-xs'>
          <h4 className='text-orange-500 font-semibold capitalize text-sm'>{project?.category} Architecture</h4>
          <p className='font-mono text-muted-foreground'>Priority: #{project?.priorityLevel}</p>
        </div>

        <div>
          <h2 className='font-bold text-lg lg:text-2xl capitalize'>{project?.projectName}</h2>
          <p className='text-muted-foreground text-sm'>{project?.desc}</p>
        </div>

        <div className='border-y border-orange-500/30 py-5 space-y-5'>

          {

          }
          <div className='space-y-2'>
            <p className='text-[12px] font-mono uppercase text-muted-foreground'>01. Interface & Client</p>

            {
              project?.interfaceClient?.length > 0 && <div className='flex flex-wrap gap-2'>
                {
                  project?.interfaceClient?.map((data, index) => (
                    <div key={index} className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'>
                      <FaCode />
                      <p>{data}</p>
                    </div>
                  ))
                }
              </div>
            }

          </div>


          {
            project?.apiServices?.length > 0 && <div className='space-y-2'>
              <p className='text-[12px] font-mono uppercase text-muted-foreground'>02. Api & Services</p>

              <div className='flex flex-wrap gap-2'>
                {
                  project?.apiServices?.map((data, index) => (
                    <div key={index} className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'>
                      <FaCode />
                      <p>{data}</p>
                    </div>
                  ))
                }
              </div>
            </div>
          }

          {project?.dataInfrastructure?.length > 0 && (
            <div className='space-y-2'>
              <p className='text-[12px] font-mono uppercase text-muted-foreground'>
                03. Data & Infrastructure
              </p>

              <div className='flex flex-wrap gap-2'>
                {project.dataInfrastructure.map((data, index) => (
                  <div
                    key={index}
                    className='border border-orange-500/30 rounded-md bg-orange-500/5 backdrop-blur-xs flex items-center gap-2 w-max flex-wrap text-sm py-0.5 px-2'
                  >
                    <i><FaCode /></i>
                    <p>{data}</p>
                  </div>
                ))}
              </div>
            </div>
          )}


        </div>


        <div>
          <div className='my-5 flex items-center gap-2'>
            <a href={project?.liveLink} target='_blank' className='bg-orange-500 text-foreground flex items-center gap-2 py-1.5 px-2 rounded-md text-xs cursor-pointer hover:-translate-y-0.5 transition-all'>Launch Live App <ArrowUpRightFromSquareIcon size={14} /></a>
            <a href={project?.githubRepositoryLink} target='_blank' className='bg-gray-100/5 text-foreground flex items-center gap-2 py-1.5 px-2 rounded-md text-xs cursor-pointer hover:-translate-y-0.5 transition-all'><FaGithub size={14} /> Repository </a>
          </div>

          <button className='text-xs flex items-center gap-2 text-orange-500 hover:-translate-y-0.5 transition-all cursor-pointer'>Spec & Deep Live <ArrowUpRight size={14} /></button>
        </div>

      </div>

    </div>
  )
}

export default ProjectCard
