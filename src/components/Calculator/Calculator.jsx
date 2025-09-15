import React, { useState } from "react";
import { get_combined_aqi } from "./API";
import { AQI_BREAKPOINTS } from "./API"; // Import AQI breakpoints

// Utility function to get color based on AQI value
const getAqiColor = (aqiValue, aqiType) => {
  const breakpoints = AQI_BREAKPOINTS[aqiType];
  
  for (let i = breakpoints.length - 1; i >= 0; i--) {
    if (aqiValue >= breakpoints[i].value) {
      return breakpoints[i].color;
    }
  }

  return "#000"; // Fallback color
};

const Calculator = () => {
  const [formData, setFormData] = useState({
    pm25: "",
    pm10: "",
    co: "",
    no2: "",
    ozone: "",
    so2: "",
    aqiType: "IND"
  });

  const [aqiResult, setAqiResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { pm25, pm10, co, no2, ozone, so2, nh3, pb, aqiType } = formData;
    const aqi = get_combined_aqi(
      parseFloat(pm25),
      parseFloat(pm10),
      parseFloat(co),
      parseFloat(no2),
      parseFloat(ozone),
      parseFloat(so2),
      parseFloat(nh3),
      parseFloat(pb),
      aqiType
    );
    setAqiResult(aqi);
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4" style={{width:'100vw'}}>
      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Air Quality Index Calculator
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Input fields for pollutants */}
          <div className="flex flex-col">
            <label htmlFor="pm25" className="text-gray-600 mb-1">
              PM2.5 (µg/m³)
            </label>
            <input
              type="number"
              id="pm25"
              name="pm25"
              step="any"
              value={formData.pm25}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="pm10" className="text-gray-600 mb-1">
              PM10 (µg/m³)
            </label>
            <input
              type="number"
              id="pm10"
              name="pm10"
              step="any"
              value={formData.pm10}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="co" className="text-gray-600 mb-1">
              CO (mg/m³)
            </label>
            <input
              type="number"
              id="co"
              name="co"
              step="any"
              value={formData.co}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="no2" className="text-gray-600 mb-1">
              NO2 (µg/m³)
            </label>
            <input
              type="number"
              id="no2"
              name="no2"
              step="any"
              value={formData.no2}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="ozone" className="text-gray-600 mb-1">
              Ozone (µg/m³)
            </label>
            <input
              type="number"
              id="ozone"
              name="ozone"
              step="any"
              value={formData.ozone}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="so2" className="text-gray-600 mb-1">
              SO2 (µg/m³)
            </label>
            <input
              type="number"
              id="so2"
              name="so2"
              step="any"
              value={formData.so2}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="nh3" className="text-gray-600 mb-1">
              NH3 (µg/m³)
            </label>
            <input
              type="number"
              id="nh3"
              name="nh3"
              step="any"
              value={formData.nh3}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="pb" className="text-gray-600 mb-1">
              Pb (µg/m³)
            </label>
            <input
              type="number"
              id="pb"
              name="pb"
              step="any"
              value={formData.pb}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* AQI Type Selector */}
          <div className="flex flex-col">
            <label htmlFor="aqiType" className="text-gray-600 mb-1">
              AQI Type
            </label>
            <select
              id="aqiType"
              name="aqiType"
              value={formData.aqiType}
              onChange={handleChange}
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="IND">India (IND)</option>
              <option value="US">United States (US)</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Calculate AQI
          </button>
        </form>

        {/* AQI Result Section */}
        {aqiResult !== null && (
          <div
            className="mt-6 p-4 bg-gray-50 rounded shadow"
            style={{ backgroundColor: getAqiColor(aqiResult, formData.aqiType) }}
          >
            <h3 className="text-xl font-semibold">
              AQI Result:{" "}
              <span className={`font-bold`}>
                {aqiResult}
              </span>
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calculator;
