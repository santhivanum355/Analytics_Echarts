import React, { JSX, useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";

export default function Feature(): JSX.Element {
  const [price, setPrice] = useState<number>(500);
  const [showChart, setShowChart] = useState<boolean>(false);

  // Auto-change price every second
  useEffect(() => {
    const intervalId = setInterval(() => {
      const randomPrice = Math.floor(Math.random() * 900) + 100;
      setPrice(randomPrice);
    }, 1000); //change 1second

    return () => clearInterval(intervalId);
  }, []);

  // ECharts configuration
  const chartOption = {
    title: {
      text: "Weekly Price Trend",
      left: "center"
    },
    tooltip: {
      trigger: "axis"
    },
    xAxis: {
      type: "category",
      data: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ]
    },
    yAxis: {
      type: "value",
      name: "Price (₹)"
    },
    series: [
      {
        name: "Price",
        type: "line",
        data: [300, 450, 500, 620, 700, 820, 999],
        smooth: true
      }
    ]
  };

  return (
    <>
      {/* Cards */}
      <div className="flex justify-around mt-10">

        {[1, 2, 3].map((_, index) => (
          <div key={index} className="w-80 border-2 h-50">
            <h2 className="bg-blue-600 p-2 pl-28 text-white font-bold text-lg">
              Total Price
            </h2>
            <div className="flex items-center justify-center pt-13">
              <button
                onClick={() => setShowChart(true)}
                className="rounded-md bg-purple-600 px-5 py-2.5 text-base text-white hover:bg-blue-500">
                ₹{price}
              </button>
            </div>
          </div>
        ))}

      </div>

      {/* Popup / Modal */}
      {showChart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[600px] relative">
            <button
              onClick={() => setShowChart(false)}
              className="absolute top-2 right-3 text-xl font-bold">
              ×
            </button>
            <ReactECharts
              option={chartOption}
              style={{ height: "400px", width: "100%" }}
           />
         </div>
       </div>
      )}
   </>
  );
}






