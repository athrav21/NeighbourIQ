import { useState } from "react";
import axios from "axios";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const TOKEN = "a1be0ac6ca159cb5ee2d22279012abd305f671e2";

  const getAQI = async () => {
    try {
      const res = await axios.get(
        `https://api.waqi.info/feed/${city}/?token=${TOKEN}`
      );

      setData(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const getAQILabel = (aqi) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive";
    if (aqi <= 200) return "Unhealthy";
    return "Very Unhealthy";
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-10">

      <h1 className="text-5xl font-bold mb-10">
        NeighbourIQ
      </h1>

      <div className="flex gap-4 mb-10">
        <input
          type="text"
          placeholder="Enter area or city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-5 py-3 rounded-lg text-black w-80"
        />

        <button
          onClick={getAQI}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Search
        </button>
      </div>

      {data && (
        <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-2xl shadow-2xl">

          <h2 className="text-3xl font-semibold mb-6">
            {data.city.name}
          </h2>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">AQI</p>
              <h3 className="text-4xl font-bold">
                {data.aqi}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">Air Quality</p>
              <h3 className="text-2xl font-bold">
                {getAQILabel(data.aqi)}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">PM2.5</p>
              <h3 className="text-2xl font-bold">
                {data.iaqi.pm25?.v}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">PM10</p>
              <h3 className="text-2xl font-bold">
                {data.iaqi.pm10?.v}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">Temperature</p>
              <h3 className="text-2xl font-bold">
                {data.iaqi.t?.v} °C
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">Humidity</p>
              <h3 className="text-2xl font-bold">
                {data.iaqi.h?.v} %
              </h3>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}