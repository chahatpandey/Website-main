// src/components/OrganicFashion.js
import React from 'react';
import main from "./main.jpeg";

const Home = () => {
  return (
    <div className="bg-white" style={{ marginLeft: '0vw' , width:'100vw'}}>
      <section className="bg-[#FCF8F1] bg-opacity-30 py-10 sm:py-16 lg:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div id="home">
              <h1 className="mt-4 text-4xl font-bold text-black lg:mt-8 sm:text-6xl xl:text-8xl">
                Monitor, Protect, Breathe Clean Today!
              </h1>
              <p className="mt-4 text-base text-black lg:mt-8 sm:text-xl">
                Transform Your Space with Intelligent Air Quality Solutions!
              </p>
            </div>
            <div>
              <img className="w-full h-auto rounded-lg" src={main} alt="Air Quality Solutions" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
