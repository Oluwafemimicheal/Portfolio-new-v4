import React from 'react'
import Heading from '../common/heading'
import AboutCard from '../common/aboutCard'

const About = () => {
  return (
    <section className='py-20 space-y-10 lg:w-300 w-full px-5 lg:px-0 mx-auto'>
      <Heading 
      topText={"Engineering Philosophy & Background"}
        sectionText={"Building With Craftsmanship & Business Focus"}
        desc={"Transforming complex product requirements into resilient, user-centric software that scales seamlessly."}
      />

      <div>
        <AboutCard/>
      </div>
      
    </section>
  )
}

export default About
