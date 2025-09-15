// Breakpoints
const AQI_BREAKPOINTS = {
  IND: [
    { value: 0, color: "#17AF35" },
    { value: 51, color: "#74CB40" },
    { value: 101, color: "#E1CB43" },
    { value: 201, color: "#E08638" },
    { value: 301, color: "#CE2121" },
    { value: 401, color: "#A60505" }
  ],
  US: [
    { value: 0, color: "#17AF35" },
    { value: 51, color: "#E1CB43" },
    { value: 101, color: "#E08638" },
    { value: 151, color: "#CE2121" },
    { value: 201, color: "#8F3F98" },
    { value: 301, color: "#A60505" }
  ]
};
  
  // Linear Interpolation Function
  const linear = (aqiHigh, aqiLow, concHigh, concLow, conc) => {
    return ((conc - concLow) * (aqiHigh - aqiLow)) / ((concHigh - concLow)*1.0) + aqiLow;
  };
  
  // AQI Calculation Functions
  const pm25_aqi = (value, aqiType) => {
    if (value < 0) return null;
    let result = null;
  
    // For India AQI Calculation
    if (aqiType === "IND") {
      if (value <= 30) result = (value * 50) / 30;
      else if (30 < value && value <= 60) result = 50 + ((value - 30) * 50) / 30;
      else if (60 < value && value <= 90) result = 100 + ((value - 60) * 100) / 30;
      else if (90 < value && value <= 120) result = 200 + ((value - 90) * 100) / 30;
      else if (120 < value && value <= 250) result = 300 + ((value - 120) * 100) / 130;
      else result = 400 + ((value - 250) * 100) / 130;
    }
    // For US AQI Calculation
    else if (aqiType === "US") {
      if (value <= 9.0) {
        result = linear(50, 0, 9, 0, value);
      } else if (value <= 35.4) {
        result = linear(100, 51, 35.4, 9.1, value);
      } else if (value <= 55.4) {
        result = linear(150, 101, 55.4, 35.5, value);
      } else if (value <= 125.4) {
        result = linear(200, 151, 125.4, 55.5, value);
      } else if (value <= 225.4) {
        result = linear(300, 201, 225.4, 125.5, value);
      } else if (225.5 < value) {
        result = linear(500, 301, 325.4, 225.5, value);
      }
    }
  
    if (result != null) return Math.round(result);
    return result;
  };
  

  function pm10_aqi(value, aqiType) {
    let result = null;
  
    // Return null if the value is less than 0
    if (value < 0) {
      return null;
    }
  
    // AQI calculation for India (IND)
    if (aqiType === "IND") {
      if (value <= 50) {
        result = value;
      } else if (50 < value && value <= 100) {
        result = value;
      } else if (100 < value && value <= 250) {
        result = 100 + ((value - 100) * 100) / 150.0;
      } else if (250 < value && value <= 350) {
        result = 200 + (value - 250);
      } else if (350 < value && value <= 430) {
        result = 300 + ((value - 350) * 100) / 80.0;
      } else if (value > 430) {
        result = 400 + ((value - 430) * 100) / 80.0;
      }
    }
    // AQI calculation for the US (US)
    else if (aqiType === "US") {
      if (value <= 54) {
        result = linear(50, 0, 54, 0, value);
      } else if (value <= 154) {
        result = linear(100, 51, 154, 55, value);
      } else if (value <= 254) {
        result = linear(150, 101, 254, 155, value);
      } else if (value <= 354) {
        result = linear(200, 151, 354, 255, value);
      } else if (value <= 424) {
        result = linear(300, 201, 424, 355, value);
      } else if (value > 424) {
        result = linear(500, 301, 604, 425, value);
      }
    }
  
    // Round the result if it's not null
    if (result !== null) {
      result = Math.round(result);
    }
  
    return result;
  }  

  function co_aqi(value, aqiType) {
    let result = null;
  
    // Return null if the value is less than 0
    if (value < 0) {
      return null;
    }
  
    // AQI calculation for India (IND)
    if (aqiType === "IND") {
      if (value <= 0.87) {
        result = linear(50, 0, 0.87, 0, value);
      } else if (value <= 1.75) {
        result = linear(100, 50, 1.75, 0.87, value);
      } else if (value <= 8.73) {
        result = linear(200, 100, 8.73, 1.75, value);
      } else if (value <= 14.84) {
        result = linear(300, 200, 14.84, 8.73, value);
      } else if (value <= 29.68) {
        result = linear(400, 300, 29.68, 14.84, value);
      } else if (value > 29.68) {
        result = linear(500, 400, 29.68 + (29.68 - 14.84), 29.68, value);
      }
    }
    // AQI calculation for the US (US)
    else if (aqiType === "US") {
      if (value <= 4.4) {
        result = linear(50, 0, 4.4, 0, value);
      } else if (value <= 9.4) {
        result = linear(100, 51, 9.4, 4.5, value);
      } else if (value <= 12.4) {
        result = linear(150, 101, 12.4, 9.5, value);
      } else if (value <= 15.4) {
        result = linear(200, 151, 15.4, 12.5, value);
      } else if (value <= 30.4) {
        result = linear(300, 201, 30.4, 15.5, value);
      } else if (value > 30.4) {
        result = linear(500, 301, 30.4, 15.5, value);
      }
    }
  
    // Round the result if it's not null
    if (result !== null) {
      result = Math.round(result);
    }
  
    return result;
  }
  

  function no2_aqi(value, aqiType) {
    console.log("NO2 Value:", value, "AQI Type:", aqiType);

    let result = null;
  
    // Return null if the value is less than 0
    if (value < 0) {
      return null;
    }
  
    // AQI calculation for India (IND)
    if (aqiType === "IND") {
      if (value <= 21.28) {
        result = linear(50, 0, 21.28, 0, value);
      } else if (value <= 42.55) {
        result = linear(100, 50, 42.55, 21.28, value);
      } else if (value <= 95.74) {
        result = linear(200, 100, 95.74, 42.55, value);
      } else if (value <= 148.94) {
        result = linear(300, 200, 148.94, 95.74, value);
      } else if (value <= 212.77) {
        result = linear(400, 300, 212.77, 148.94, value);
      } else if (value > 212.77) {
        result = linear(500, 400, 212.77 + (212.77 - 148.94), 212.77, value);
      }
    }
    // AQI calculation for the US (US)
    else if (aqiType === "US") {
      if (value <= 53) {
        result = linear(50, 0, 53, 0, value);
      } else if (value <= 100) {
        result = linear(100, 51, 100, 54, value);
      } else if (value <= 360) {
        result = linear(150, 101, 360, 101, value);
      } else if (value <= 649) {
        result = linear(200, 151, 649, 361, value);
      } else if (value <= 1249) {
        result = linear(300, 201, 1249, 650, value);
      } else if (value <= 2049) {
        result = linear(500, 301, 2049, 1250, value);
      } else if (value > 2049) {
        result = linear(500, 301, 2049, 1250, value);
      }
    }
    console.log("NO2 AQI:", result);
    // Round the result if it's not null
    if (result !== null) {
      result = Math.round(result);
    }
  
    return result;
  }
  

  function ozone_aqi(value, aqiType) {
    let result = null;
  
    // Return null if the value is less than 0
    if (value < 0) {
      return null;
    }
  
    // AQI calculation for India (IND)
    if (aqiType === "IND") {
      if (value <= 25.51) {
        result = linear(50, 0, 25.51, 0, value);
      } else if (value <= 51.02) {
        result = linear(100, 50, 51.02, 25.51, value);
      } else if (value <= 85.71) {
        result = linear(200, 100, 85.71, 51.02, value);
      } else if (value <= 106.12) {
        result = linear(300, 200, 106.12, 85.71, value);
      } else if (value <= 381.63) {
        result = linear(400, 300, 381.63, 106.12, value);
      } else if (value > 381.63) {
        result = linear(500, 400, 381.63 + (381.63 - 106.12), 381.63, value);
      }
    }
    // AQI calculation for the US (US)
    else if (aqiType === "US") {
      if (value <= 124) {
        result = null;  // Below the threshold for AQI calculation
      } else if (value <= 164) {
        result = linear(150, 101, 164, 125, value);
      } else if (value <= 204) {
        result = linear(200, 151, 204, 165, value);
      } else if (value <= 404) {
        result = linear(300, 201, 404, 205, value);
      } else if (value <= 604) {
        result = linear(500, 301, 604, 405, value);
      } else if (value > 604) {
        result = linear(500, 301, 604, 405, value);
      }
    }
  
    // Round the result if it's not null
    if (result !== null) {
      result = Math.round(result);
    }
  
    return result;
  }
  

  function so2_aqi(value, aqi_type) {
    var result;
  
    if (value < 0) {
      return null;
    }
  
    result = null;
  
    if (aqi_type === "IND") {
      if (value <= 15.27) {
        result = linear(50, 0, 15.27, 0, value);
      } else {
        if (value <= 30.53) {
          result = linear(100, 50, 30.53, 15.27, value);
        } else {
          if (value <= 145.04) {
            result = linear(200, 100, 145.04, 30.53, value);
          } else {
            if (value <= 305.34) {
              result = linear(300, 200, 305.34, 145.04, value);
            } else {
              if (value <= 610.69) {
                result = linear(400, 300, 610.69, 305.34, value);
              } else {
                if (value > 610.69) {
                  result = linear(500, 400, 610.69 + (610.69 - 305.34), 610.69, value);
                }
              }
            }
          }
        }
      }
    } else {
      if (aqi_type === "US") {
        if (value <= 35) {
          result = linear(50, 0, 35, 0, value);
        } else {
          if (value <= 75) {
            result = linear(100, 51, 75, 36, value);
          } else {
            if (value <= 185) {
              result = linear(150, 101, 185, 76, value);
            } else {
              if (value <= 304) {
                result = linear(200, 151, 304, 186, value);
              } else {
                if (value <= 604) {
                  result = linear(300, 201, 604, 305, value);
                } else {
                  if (value <= 1004) {
                    result = linear(500, 301, 1004, 605, value);
                  } else {
                    if (value > 1004) {
                      result = linear(500, 301, 1004, 605, value);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  
    if (result !== null) {
      result = Number.parseInt(Math.round(result));
    }
  
    return result;
  }

  function nh3_aqi(value, aqi_type) {
    var result;
  
    if (value < 0) {
      return null;
    }
  
    result = null;
  
    if (aqi_type === "IND") {
      if (value <= 285.71) {
        result = linear(50, 0, 285.71, 0, value);
      } else {
        if (value <= 571.43) {
          result = linear(100, 50, 571.43, 285.71, value);
        } else {
          if (value <= 1142.86) {
            result = linear(200, 100, 1142.86, 571.43, value);
          } else {
            if (value <= 1714.29) {
              result = linear(300, 200, 1714.29, 1142.86, value);
            } else {
              if (value <= 2571.43) {
                result = linear(400, 300, 2571.43, 1714.29, value);
              } else {
                if (value > 2571.43) {
                  result = linear(500, 400, 2571.43 + (2571.43 - 1714.29), 2571.43, value);
                }
              }
            }
          }
        }
      }
    }
  
    if (result !== null) {
      result = Number.parseInt(Math.round(result));
    }
  
    return result;
  }
  
  function pb_aqi(value, aqi_type) {
    var result;
  
    if (value < 0) {
      return null;
    }
  
    result = null;
  
    if (aqi_type === "IND") {
      if (value <= 0.5) {
        result = linear(50, 0, 0.5, 0, value);
      } else {
        if (value <= 1) {
          result = linear(100, 50, 1, 0.5, value);
        } else {
          if (value <= 2) {
            result = linear(200, 100, 2, 1.0, value);
          } else {
            if (value <= 3) {
              result = linear(300, 200, 3, 2.0, value);
            } else {
              if (value <= 3.5) {
                result = linear(400, 300, 3.5, 3.0, value);
              } else {
                if (value > 3.5) {
                  result = linear(500, 400, 3.5 + (3.5 - 3.0), 3.5, value);
                }
              }
            }
          }
        }
      }
    }
  
    if (result !== null) {
      result = Number.parseInt(Math.round(result));
    }
  
    return result;
  }
  
  // Similarly, convert other functions (pm10_aqi, co_aqi, etc.)
  
  // Combined AQI Calculation
  const get_combined_aqi = (pm25, pm10, co, no2, ozone, so2, nh3, pb, aqiType) => {
    const pm25_aqi_value = pm25_aqi(pm25, aqiType);
    const pm10_aqi_value = pm10_aqi(pm10, aqiType);
    const co_aqi_value = co_aqi(co, aqiType);
    const no2_aqi_value = no2_aqi(no2, aqiType);
    const ozone_aqi_value = ozone_aqi(ozone, aqiType);
    const so2_aqi_value = so2_aqi(so2, aqiType);
    const nh3_aqi_value = nh3_aqi(nh3, aqiType);
    const pb_aqi_value = pb_aqi(pb, aqiType);
  
    const all_aqis = [
      pm25_aqi_value,
      pm10_aqi_value,
      co_aqi_value,
      no2_aqi_value,
      ozone_aqi_value,
      so2_aqi_value,
      nh3_aqi_value,
      pb_aqi_value,
    ].filter((val) => val != null);
  
    return all_aqis.length ? Math.max(...all_aqis) : 0;
  };
  
  export { get_combined_aqi };
  export {AQI_BREAKPOINTS}


  // problem in no2

  // console.log();
  // console.log(no2_aqi(10, "US"));
  // console.log(ozone_aqi(10, "US"));
  // console.log(no2_aqi(15, "IND"));
