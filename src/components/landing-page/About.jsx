import React, { useRef, useState } from 'react'
import Heading from '../common/heading'
import AboutCard from '../common/aboutCard'
import { ChevronDown, ChevronUp, Code, MemoryStick } from 'lucide-react'
import { GiTeamIdea } from 'react-icons/gi'
import { FcMindMap } from 'react-icons/fc'
import { SkillCard } from '../common/Card'
import { useScrollReveal } from '@/lib/reveal'


const skillDetails = [
  {
    icon: <Code />,
    title: "Clean Architecture",
    desc: "Separation of concerns, modular domain services, and typed contracts."
  },
  {
    icon: <MemoryStick />,
    title: "High Performance",
    desc: "Optimized rendering cycles, snappy interactions, and lean payloads."
  },
  {
    icon: <GiTeamIdea />,
    title: "Team Leadership",
    desc: "Code reviews, backlog management, and mentoring junior engineers."
  },
  {
    icon: <FcMindMap />,
    title: "Product Mindset",
    desc: "Aligning technical execution with business value and UX standards."
  },

]

const About = () => {
  const [show, setShow] = useState(false)
  const ref = useRef(null);
  useScrollReveal(ref, { selector: ".card", interval: 120 });
  useScrollReveal(ref);

  return (
    <section className='py-20 space-y-10 lg:w-300 w-full px-5 lg:px-0 mx-auto'>
      <Heading
        topText={"Engineering Philosophy & Background"}
        sectionText={"Building With Craftsmanship & Business Focus"}
        desc={"Transforming complex product requirements into resilient, user-centric software that scales seamlessly."}
      />

      <div className='flex justify-between lg:flex-row flex-col items-start lg:gap-16 gap-5'>
        <div ref={ref}>
          <AboutCard />
        </div>

        <div>
          <div className='space-y-3 text-muted-foreground'>
            <p>I am a results-oriented Full-Stack Software Engineer with genuine production experience designing, developing, and deploying mission-critical applications. My engineering foundation spans low-latency real-time platforms, high-conversion commercial e-commerce systems, and robust fintech integrations.</p>
            <p>On the backend, I design reliable RESTful micro-services and event-driven APIs using <b className='text-foreground'> Node.js, Express, and Python,</b> with secure role-based access controls and relational modeling in <b className='text-foreground'>PostgreSQL & Prisma.</b> On the client side, I architect modular, accessible, and responsive interfaces with TypeScript, React, and Next.js.</p>

            {
              show && <div className='space-y-3'>
                <hr />
                <p>Beyond building systems, I have actively led engineering teams—defining code review standards, managing delivery backlogs, and architecting key platform initiatives such as the QikTalk real-time chat engine serving over 1,000+ active users.</p>

                <p>I am also dedicated to community advancement, actively publishing educational content and mentoring junior engineers to establish solid foundations in modern software design patterns and industry workflows.</p>
              </div>
            }

            <button onClick={() => setShow(prev => !prev)} className='text-sm text-orange-500'>{show ? <p className='flex items-center gap-1'>Show Less <ChevronUp size={16} /> </p> : <p className='flex items-center gap-1'> Read Full Story <ChevronDown size={16} /> </p>}</button>


          </div>

          <div className='mt-5'>
            <hr />
            <div className='grid lg:grid-cols-2 gap-5 mt-5' ref={ref}>
              {
                skillDetails.map((data, index) => (
                  <SkillCard key={index} cardScroll="card" data={data} />
                ))
              }
            </div>
          </div>

        </div>
      </div>


    </section>
  )
}

export default About
