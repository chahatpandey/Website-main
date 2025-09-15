import React from "react";
import LinkMonitor from "./LinkMonitor";
import SolarPower from "./SolarPower";
import AirMonitorMain from "./assets/AirMonitorMain.png"
import PollutantsDescription from "./PollutantDesc";

const AirQualityMonitor = () => {
  return (
    <div className="bg-gray-100 p-8"style={{width:'100vw',marginLeft:'0vw'}}>
      <img src={AirMonitorMain} alt="hello" />
      <h1 className="text-3xl text-center p-12 font-bold mt-20">The smart air quality monitors make it easy to understand what's in your air</h1>
      {/* Top Icons */}
      <div className="grid grid-cols-4 gap-6 text-center mb-12">
        <div>
          <div className="text-4xl mb-2">👤</div>
          <p>AQI</p>
        </div>
        <div>
          <div className="text-4xl mb-2">🌫</div>
          <p>PM1</p>
        </div>
        <div>
          <div className="text-4xl mb-2">🌫</div>
          <p>PM2.5</p>
        </div>
        <div>
          <div className="text-4xl mb-2">🌫</div>
          <p>PM10</p>
        </div>
        <div>
          <div className="text-4xl mb-2">💨</div>
          <p>Optional CO2</p>
        </div>
        <div>
          <div className="text-4xl mb-2">🌡</div>
          <p>Temperature</p>
        </div>
        <div>
          <div className="text-4xl mb-2">💧</div>
          <p>Humidity</p>
        </div>
        <div>
          <div className="text-4xl mb-2">📊</div>
          <p>Air Pressure</p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">AirGuard AirVisual Pro Indoor</h3>
          <p className="text-gray-600">
            Designed to measure indoor air quality inside homes, businesses,
            schools and other public facilities. Monitors air pollution
            generated indoors by activities such as cooking, smoking, wood
            burning, interior decoration, and renovation.
          </p>
          <button className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
            Discover
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">AirVisual Outdoor</h3>
          <p className="text-gray-600">
            The ultimate outdoor air quality monitor. Ideal for monitoring local
            outdoor air quality in residential neighborhoods, traffic school
            grounds, industrial areas, and cities.
          </p>
          <button className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
            Learn More
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">#1 Rated Air Quality App</h3>
          <p className="text-gray-600">
            The AirVisual Pro and Airvisual Outdoor monitors leverage the
            world's most intelligent air quality app, acclaimed and trusted by
            millions.
          </p>
          <button className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
            Explore
          </button>
        </div>
      </div>
      <LinkMonitor/>
      <PollutantsDescription/>
      <SolarPower/>
    </div>
    
  );
};

export default AirQualityMonitor;
