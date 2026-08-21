import React from 'react'
import { FaLinkedin, FaSquareFacebook, FaSquareInstagram, FaSquareTwitter } from 'react-icons/fa6'

export default function Contact() {
    return (
        <>
            <div className="contact-container">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <img src="./images/heroImage.png" className='logo' />
                        <h1 className="name">Nahid Mulla</h1>
                        <h2 className="title">Web Developer</h2>
                        <div className="social-icons">
                            <FaLinkedin />
                            <FaSquareFacebook />
                            <FaSquareTwitter />
                            <FaSquareInstagram />
                        </div>
                        <p className="label">My Personal Contact</p>
                        <p className="contact">+3430-3434-343</p>


                        <p className="label">Say Hello, On Skype</p>
                        <p className="contact">Skype</p>
                    </div>
                    <div className="contact-form-box">
                        <h2 className="form-heading">
                            Contact <br /> Me.
                        </h2>
                        <form className="contact-form">
                            <div className="form-group">
                                <label>What is Your Name</label>
                                <input type="text" className='form-input' />
                            </div>
                            <div className="form-group">
                                <label>What is Your Email</label>
                                <input type="email" className='form-input' />
                            </div>
                            <div className="form-group">
                                <label>Write your message here</label>
                                <textarea rows="3" className='form-input'></textarea>
                            </div>

                            <button className='portfolio-btn commonBtn'>SEND MESSAGE</button>

                        </form>
                        <div className="form-bg"></div>
                    </div>
                </div>

                <footer className='footer'>
                    <div className="footer-top">
                        <div className="logo">
                            <img src="./portfolio-logo.png" />
                            <span>Portfolio</span>
                        </div>
                        <div className="footer-links">
                            <a href="#">Home</a>
                            <a href="#">Portfolio</a>
                            <a href="#">Testimonials</a>
                            <a href="#">About Me</a>
                            <a href="#">Contact</a>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        &copy; 2025 - <span>Nahid Mulla</span> by. All Rights Reserved
                    </div>
                </footer>
            </div>


        </>
    )
}
