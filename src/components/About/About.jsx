import React from 'react'
// import "../About/About.css"
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <div id="about">
        {/* <h1 className='abt-heading'>WHO WE ARE?</h1>
        <p className='abt-para'>We are a team of passionate innovators dedicated to creating intelligent solutions for healthier, smarter living. Our air quality sensors and environmental monitors empower individuals and businesses to make informed decisions for a cleaner, safer future.</p> */}

<div className="py-90">

<Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <div className="container mx-auto px-12 md:px-10 lg:px-20" style={{ marginLeft: '8vw',marginRight: '6vw',width:'80vw', fontFamily: 'Poppins' ,marginTop: '5vh',}}>
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-8">
          WHO WE ARE
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Section 1: Our Story */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Founded with the vision to revolutionize the air quality industry,
              we are committed to providing advanced and user-friendly air
              quality monitoring solutions. Our mission is to empower
              individuals and businesses to take control of the air they
              breathe.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              With years of research and development, we are proud to offer
              state-of-the-art sensors that are not only accurate but also
              accessible. We believe that clean air is a right, and we’re here
              to make it happen for everyone.
            </p>
          </div>
          
          {/* Section 2: Image */}
          <div className="flex items-center justify-center">
            <img
              src="https://via.placeholder.com/500x300"
              alt="Our Team"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Section 3: Vision */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To create a world where everyone has access to clean air.
            </p>
          </div>

          {/* Section 4: Mission */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To provide high-quality air monitoring tools that make it easier
              for people to understand and improve air quality in their
              environment.
            </p>
          </div>

          {/* Section 5: Values */}
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Our Values
            </h3>
            <p className="text-gray-600">
              Innovation, Integrity, Sustainability, and Accessibility.
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default About
