import React from 'react';

const PollutantsDescription = () => {
  return (
    <>
    <h1 className='text-2xl text-center mt-20'>Why purify and monitor the air in your environment?</h1>
        <h1 className='text-4xl text-center font-bold'>Harmful pollutants found in your home and environment</h1>
    <div className="flex justify-center items-center h-screen bg-gray-100 p-8">     
      <div className="grid grid-cols-3 gap-8 max-w-6xl">
        {/* VOCs */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">VOC's</h2>
          <p className="text-gray-700">
            Volatile Organic Compounds (VOCs) are a large group of chemicals that are found in many products we use to build and maintain our homes. Once these chemicals are in our homes, they are released or “off-gas” into the indoor air we breathe. They may or may not be able to be smelled, and smelling is not a good indicator of health risk.
          </p>
        </div>

        {/* Formaldehyde */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Formaldehyde</h2>
          <p className="text-gray-700">
            Indoor sources may be combustion processes such as smoking, heating, cooking, or candle or incense burning. However, major sources in non-smoking environments appear to be building materials and consumer products that emit formaldehyde. This applies to new materials and products but can last several months.
          </p>
        </div>

        {/* PM 2.5 */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">PM 2.5</h2>
          <p className="text-gray-700">
            EPA is especially concerned about particles that are 10 micrometers in diameter or smaller because these particles are inhalable. Once inhaled, particles can affect the heart and lungs and in some cases cause serious health effects.
          </p>
        </div>

        {/* Nitrogen Dioxide */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Nitrogen Dioxide</h2>
          <p className="text-gray-700">
            Road traffic is the principal outdoor source of nitrogen dioxide. The most important indoor sources include tobacco smoke and gas-, wood-, oil-, kerosene- and coal-burning appliances such as stoves, ovens, space and water heaters and fireplaces, particularly unflued or poorly maintained appliances.
          </p>
        </div>

        {/* Sulfur Dioxide */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Sulfur Dioxide</h2>
          <p className="text-gray-700">
            Most of the sulfur dioxide released into the environment comes from electric utilities, especially those that burn coal. Some other sources of sulfur dioxide include petroleum refineries, cement manufacturing, paper pulp manufacturing, and metal smelting and processing facilities.
          </p>
        </div>

        {/* Benzene */}
        <div className="bg-white shadow-md p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Benzene</h2>
          <p className="text-gray-700">
            Mainstream cigarette smoke is another source of benzene exposure, accounting for about half of the total U.S. population exposure to this chemical. Among smokers, 90 percent of benzene exposures come from smoking. Benzene may also be found in glues, adhesives, cleaning products, and paint strippers.
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default PollutantsDescription;
