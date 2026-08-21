import React, { useState } from 'react'

export default function Navbar(props) {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <nav className='navbar'>
               
                    <div className="logo">
                        <img src="./portfolio-logo.png" alt="logo" />
                        <span>{props.title}</span>
                    </div>

                    <div className="nav-links">
                        <a href="#" className='active'>Home</a>
                        <a href="#" >Portfolio</a>
                        <a href="#" >Testimonial</a>
                        <a href="#" >About</a>
                    </div>

                    <button className='commonBtn contactUs'>Contact Me</button>
                    <button className='menu-toggle' onClick={() => setMenuOpen(!menuOpen)}>
                        <img src="" alt="" />
                    </button>

                
            </nav>

            {menuOpen &&
            (<div className="mobile-menu">
                <a href="#" className='active'>Home</a>
                <a href="#" >Portfolio</a>
                <a href="#" >Testimonial</a>
                <a href="#" >About</a>
            </div>)
}
        </>
    )
}
