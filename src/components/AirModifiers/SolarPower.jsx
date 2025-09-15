import React from "react";
import SolarPowerimg from "./assets/SolarPowerimg.png"

const SolarPower = () => {
  return (
    <div className="bg-white py-12 px-8 flex flex-col md:flex-row items-center md:items-start">
      {/* Left Text Section */}
      <div className="md:w-1/2 mb-8 md:mb-0">
        <h2 className="text-2xl font-semibold mb-4">
          Solar Power & Connectivity accessories
        </h2>
        <p className="text-gray-700 mb-6">
          The AirVisual Outdoor solar system enables professional air quality
          monitoring in remote locations. Establish internet connectivity
          everywhere via 4G/ LTE cellular USB modem. Learn more about our range
          by visiting our accessories page.
        </p>
        <button className="bg-blue-600 text-white py-2 px-4 rounded">
          View Accessories
        </button>
      </div>

      {/* Right Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={SolarPowerimg} // Replace with the actual image path
          alt="Solar Power and Connectivity"
          className="w-full max-w-sm"
        />
      </div>
    </div>
  );
};

export default SolarPower;