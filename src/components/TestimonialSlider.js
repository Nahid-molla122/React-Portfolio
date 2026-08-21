import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function TestimonialSlider() {
    const settings = {
        
        arrows:false,
        infinite:true,
        autoplay:true,
        speed:800,
        slidesToShow:1,
        slidesToScroll:1
    };
const testimonials = [
    {
        name: "Sarah Johnson",
        title: "Startup Founder",
        quote: "The MERN stack project was delivered on time with clean, maintainable code and excellent documentation.",
        image: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
        name: "Michael Lee",
        title: "Project Manager at TechWorks",
        quote: "Complex backend issues were solved quickly, and the APIs were optimized for performance and scalability.",
        image: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        name: "Priya Sharma",
        title: "UI/UX Designer",
        quote: "The frontend implementation was pixel‑perfect, responsive, and enhanced the overall user experience across devices.",
        image: "https://randomuser.me/api/portraits/women/47.jpg"
    },
];
  return (
    <>
    <section className="testimonial-section">
        <h2>Testimonials</h2>
        <div className="testimonial-box">
            <Slider {...settings}>
                {testimonials.map((item,index) => (
                    <div className='testimonial-card' key={index}>
                        <img src={item.image} />
                        <p className='quote'>{item.quote}</p>
                        <h4>{item.name}</h4>
                        <span className="title">{item.title}</span>
                    </div>
                ) )}
                
            </Slider> 
        </div>
    </section>

    </>
  )
}
