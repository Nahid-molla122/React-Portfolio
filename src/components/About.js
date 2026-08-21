import React from 'react'
import {FaDownload} from 'react-icons/fa';
import CountUp from 'react-countup';

export default function About() {
  return (
    <>
      <section className="about-section">
          <div className="about-text">
            <h2>About <span>Me</span></h2>
            <p>
                    I'm a passionate full-stack developer with expertise in React, JavaScript, and modern web technologies. I love creating intuitive user interfaces and solving complex problems through clean, efficient code. With a background in computer science, I'm committed to continuous learning and building impactful digital solutions.
            </p>
            <button className='commonBtn'><FaDownload/> Download CV</button>
          </div>


          <div className="about-stats">
              <div className="stat-box">
                <h3><CountUp end={3000} duration={2.5}/></h3>
                <p>Project Done</p>
              </div>
              <div className="stat-box">
                <h3><CountUp end={1000} duration={2.5}/></h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat-box">
                <h3><CountUp end={5000} duration={2.5}/></h3>
                <p>Clients of Worldwide</p>
              </div>
             
          </div>
      </section>
    </>
  )
}
