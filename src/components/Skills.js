import React from 'react'
import { FaAward, FaImage, FaYoutube } from 'react-icons/fa'

export default function Skills() {
  return (
    <>
      <section className="expertise-section">
        <h2 className="section-title">My Expertise</h2>
        <p className="subHeading">About My Expertise</p>
        <div className="expertise-cards">
          {
            [
              { title: "Figma", icon: <img src="./images/figma.png" />, desc: "Designing modern, user-friendly UI/UX layouts and interactive prototypes." },
              { title: "Sketch", icon: <img src="./images/sketch.jpeg"/>, desc: "Creating clean wireframes and high-quality interface designs." },
              { title: "Photoshop", icon: <img src="./images/photoshop.png"/>,  desc: "Editing images, designing graphics, and enhancing visual content."  },
              { title: "After Effects", icon: <img src="./images/after-effects.png"/>, desc: "Producing smooth animations and engaging motion graphics." },
              { title: "StoryBook", icon: <img src="./images/story-book.png"/>, desc: "Building and documenting reusable UI components efficiently." },
              { title: "InVision", icon: <img src="./images/Invision.png"/>, desc: "Collaborating on interactive prototypes and design workflows." },
              { title: "Angular", icon: <img src="./images/Angular.png"/>, desc: "Developing scalable and structured front-end applications." },
              { title: "React", icon: <img src="./images/react.png"/>, desc: "Creating fast, responsive, and component-based web applications." },
            ].map((item, index) => (
              <div key={index} className='card'>
                <div className='icon-placeholder'>{item.icon}</div>
                <h3 className="cardHeading">{item.title}</h3>
                <p className="cardsubHeading">{item.desc}</p>
              </div>
            ))
          }
        </div>

        <div className="middle-section">
          <div className="profile-box">
            <img src="./images/heroImage.png" />
          </div>
          <div className="achievements">
            <div>
              <div className="achievementsIcon"><FaAward /></div>
              <p className="award-title">Design Excellence</p>
              <p className="award-desc">UI/UX Recognition</p>
            </div>
            <div>
              <div className="achievementsIcon"><FaYoutube /></div>
              <p className="award-title">Content Creation</p>
              <p className="award-desc">Creative Media</p>
            </div>
            <div>
              <div className="achievementsIcon"><FaImage /></div>
              <p className="award-title">Visual Design</p>
              <p className="award-desc">Digital Artwork</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
