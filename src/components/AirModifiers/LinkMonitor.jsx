import React from "react";
import LinkMonitor1 from "./assets/LinkMonitor1.png"
import LinkMonitor2 from "./assets/LinkMonitor2.png"
import LinkMonitor3 from "./assets/LinkMonitor3.png"

const LinkMonitor = () => {
  return (
    <div className="bg-white py-12">
      {/* Heading and Description */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-semibold mb-4 mt-20">
          Link indoor and outdoor monitors for a full air quality picture
        </h2>
        <p className="text-gray-700 text-xl">
          Stepping inside might not be the breath of fresh air you thought it was; indoor air quality can be 2 to 5 times worse than the air outside. In a more concerning statistic, a staggering 92% of people worldwide are breathing air that doesn’t meet health standards, exposing them to harmful levels of air pollution. This highlights a pressing need for awareness and action towards cleaner air, both in our personal spaces and across the globe.
        </p>
      </div>

      {/* Image of Device */}
      <div className="flex justify-center items-center mb-12">
        <img
          src={LinkMonitor1} // Replace with the actual path
          alt="IQAir Device"
          className="w-64"
        />
      </div>

      {/* Split Image Section */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="w-full h-full">
          <img
            src={LinkMonitor2} // Replace with the actual path
            alt="Outdoor Monitor"
            className="object-cover w-full h-full"
          />
        </div>
        <div className="w-full h-full">
          <img
            src={LinkMonitor3} // Replace with the actual path
            alt="Indoor Monitor"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default LinkMonitor;
