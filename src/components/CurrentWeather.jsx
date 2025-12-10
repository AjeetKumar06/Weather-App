import "material-icons/iconfont/material-icons.css";
import CurrentWeatherDescription from "./CurrentWeatherDescription/CurrentWeatherDescription";

export default function CurrentWeather({ data }) {
   console.log(data);
   const today = new Date();
   const formattedDate = today.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
   });

   return (
      <>
         <section className="lg:col-span-2 bg-white/60 backdrop-blur-xl border border-white/40 rounded p-8 shadow-xl">
            <div className="flex flex-col md:flex-row justify-between items-start mb-8">
               <div>
                  <div className="flex items-center gap-2">
                     <span className="material-icons-outlined text-xl text-gray-700">location_on</span>
                     <h2 className="text-xl font-medium text-gray-800">{data.city} </h2>
                  </div>
                  <p className="text-gray-600 text-sm">{formattedDate}</p>
               </div>
               <div className="relative mt-4 md:mt-0 w-full md:w-auto">
                  <img src={`icons/${data.weather[0].icon}.png`} alt="Image" style={{ maxWidth: "7.25rem" }} />
               </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
               <div className="flex items-start text-gray-800">
                  <span className="text-8xl md:text-9xl font-bold tracking-tighter">{Math.round(data.main.temp)}</span>
                  <span className="text-3xl md:text-4xl font-medium mt-2">°C</span>
               </div>
               <div className="text-center md:text-left">
                  <p className="text-3xl font-medium text-gray-800">{data.weather[0].description}</p>
                  <p className="text-gray-600">Feels like {Math.round(data.main.feels_like)}°C</p>
                  <p className="text-gray-600">
                     max {Math.round(data.main.temp_max)}°C - min {Math.round(data.main.temp_min)}°C
                  </p>
               </div>
            </div>

            <CurrentWeatherDescription data={data} />
         </section>
      </>
   );
}
