export default function CurrentWeatherDescription({ data }) {
   return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
         <div className="bg-white backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
            <span className="material-icons-outlined text-gray-700 !text-3xl">air</span>
            <h4 className="mt-1 text-xl font-semibold">{data.wind.speed} m/s</h4>
            <p className="text-sm text-gray-600">Wind</p>
         </div>

         <div className="bg-white backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
            <span className="material-icons-outlined text-gray-700 !text-3xl">water_drop</span>
            <h4 className="mt-1 text-xl font-semibold">{data.main.humidity}%</h4>
            <p className="text-sm text-gray-600">Humidity</p>
         </div>

         <div className="bg-white backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
            <span className="material-icons-outlined text-gray-700 !text-3xl">thermostat</span>
            <h4 className="mt-1 text-xl font-semibold">
               {data.main.pressure} <small>mm</small>
            </h4>
            <p className="text-sm text-gray-600">Pressure</p>
         </div>

         <div className="bg-white backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
            <span className="material-icons-outlined text-gray-700 !text-3xl">visibility</span>
            <h4 className="mt-1 text-xl font-semibold">{data.visibility / 1000} km</h4>
            <p className="text-sm text-gray-600">Visibility</p>
         </div>
      </div>
   );
}
