import React from 'react'
import { Typewriter } from 'react-simple-typewriter';

export default function Hero() {
    return (
        <>
            <section className="hero-section">
                <div className="hero-text">
                    <p className="intro">Hello There! </p>
                    <h1 className='main-heading'>
                        I'M Nahid Mulla <br />
                        <span className='highlight'>
                            <Typewriter words={['Frontend Developer', 'Designer', 'Freelancer']} loop={true} cursor={true} cursorStyle="|" typeSpeed={70} deleteSpeed={50} delaySpeed={1000} />
                        </span>
                    </h1>
                    <p className="description">
                        I'm a passionate Frontend Developer with expertise in creating stunning and user-friendly web applications. I specialize in React.js and have a keen eye for design, ensuring that every project I work on is both functional and visually appealing.
                    </p>
                    <div className="cta-buttons">
                        <button className="commonBtn">Hire Me</button>
                        <button className="portfolio-btn commonBtn">See Portfolio</button>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="image-wrapper">
                        <img src="./images/heroImage.png" alt="Hero Image" />
                    </div>
                </div>
            </section>
        </>
    )
}
