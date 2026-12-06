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


  return (
    <section className='py-20 space-y-10 lg:w-300 w-full px-5 lg:px-0 mx-auto' id="about">
      <Heading
        topText={"Development Philosophy & Background"}
        sectionText={"Building With Craftsmanship & Business Focus"}
        desc={"Transforming complex product requirements into resilient, user-centric software that scales seamlessly."}
      />

      <div className='flex justify-between lg:flex-row flex-col items-start lg:gap-12 gap-5'>
        <div>
          <AboutCard />
        </div>

        <div>
          <div className='space-y-3 text-muted-foreground'>
            <p>Results-driven Full-Stack Software Engineer with hands-on experience designing, developing, and deploying production-ready applications. Skilled in building scalable web platforms, e-commerce solutions, real-time systems, and fintech integrations, with a strong focus on performance, security, and business impact.</p>
            <p>Proficient in backend development using <b className='text-foreground'>Node.js, Express.js, PHP, PostgreSQL, and Prisma,</b> including <b className='text-foreground'>RESTful API development, database design, authentication, and role-based access control.</b> Experienced in building responsive, maintainable frontend applications using <b className='text-foreground'>JavaScript, TypeScript, React.js, and Next.js.</b></p>

            {
              show && <div className='space-y-3'>
                <hr />
                <p>Beyond software development, I have led student project teams, established coding standards, coordinated project delivery, and guided developers through practical software engineering workflows. <b className='text-foreground'>I have also trained and mentored 36 students,</b> helping them develop practical programming skills and build real-world applications.</p>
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
