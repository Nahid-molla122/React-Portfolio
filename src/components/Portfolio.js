import React from 'react'

export default function Portfolio() {
const portfolioItems = [
    {
        title: "Real Estate",
        desc: "A modern property listing platform with advanced search filters and responsive design.",
        img: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
    },
    {
        title: "Dashboard",
        desc: "An interactive analytics dashboard featuring charts, KPIs, and customizable widgets.",
        img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=1200&q=80"
    },
    {
        title: "Easy Rent",
        desc: "A rental management app that simplifies bookings, payments, and tenant communication.",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
]
  return (
       <>
       <section className="portfolio-section">
             <div className="portfolio-header">
                <div>
                    <h2 className="section-title">My Portfolio</h2>
                    <p className="section-subtitle">Recent Projects</p>
                </div>
                <button className='commonBtn'>View All</button>
             </div>

             <div className="portfolio-grid">
                {portfolioItems.map((item,index) => (
                    <div className="portfolio-card" key={index}>
                         <img src={item.img} alt={item.title}/>
                         <div className="card-content">
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                            <button className='commonBtn'>View In Behance</button>
                         </div>
                    </div>
                ))}
             </div>
       </section>
       </>
  )
}