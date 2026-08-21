import React from 'react'
import { FaGraduationCap, FaNetworkWired } from 'react-icons/fa';

export default function EducationExpertise() {
   const education = [
    {
        title: 'University of Dhaka',
        subtitle: 'Bachelor of Science in Computer Science',
        date: '2008 - 2012'
    },
    {
        title: 'Bangladesh University of Engineering and Technology (BUET)',
        subtitle: 'Master of Science in Software Engineering',
        date: '2013 - 2015'
    },
    {
        title: 'Coursera / Google',
        subtitle: 'Professional Certificate in UX Design',
        date: '2020'
    },
];

const work = [
    {
        title: 'Tech Solutions Ltd.',
        subtitle: 'Frontend Developer (React, HTML, CSS)',
        date: '2015 - 2018'
    },
    {
        title: 'Creative IT Agency',
        subtitle: 'UI/UX Designer & WordPress Specialist',
        date: '2018 - 2021'
    },
    {
        title: 'Freelance / Remote',
        subtitle: 'Full-Stack Developer (Node.js, MongoDB, Express)',
        date: '2021 - Present'
    },
];
    const renderCard = (item, index) => (
        <div className='Educationcard' key={index}>
            <div>
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
            </div>
            <span className='date-label'>{item.date}</span> 
        </div>
    )
  return (
    <>
    <section className="edu-work">
        <h2 className="section-title">My Education & Work Experience</h2>
        <p className="subHeading">Education & Work</p>

        <div className="edu-work-container">
            <div className="box">
                <div className="box-header">
                    <span className="icon">
                        <FaGraduationCap/>
                    </span>
                    <h3>Education</h3>
                </div>
                {
                    education.map((item, index) => renderCard(item,index))
                }
            </div>

            <div className="box">
                <div className="box-header">
                    <span className="icon">
                        <FaNetworkWired/>
                    </span>
                     <h3>Work Experience</h3>
                </div>
                {
                    work.map((item, index) => renderCard(item,index))
                }
            </div>
        </div>
    </section>
    </>
  )
}
