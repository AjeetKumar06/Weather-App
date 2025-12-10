export default function Forecast({ data, days }) {
   const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
   const dayInWeek = new Date().getDay();

   const forecastDays = weekDays.slice(dayInWeek, weekDays.length).concat(weekDays.slice(0, dayInWeek));

   return (
      <div className="widgetForecast bg-white/60">
         <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>

         <div className="space-y-3">
            {/* <div className="flex items-center justify-between p-3 bg-gray-100/80  rounded-2xl">
               <p className="font-medium w-1/4 text-gray-800 ">Today</p>
               <div className="flex items-center gap-2 w-1/4 justify-center">
                  <span className="material-icons-outlined text-primary text-2xl">rainy</span>
               </div>

               <div className="text-center">
                  <div className="flex flex-wrap items-end justify-center">
                     <span className="font-medium text-gray-800">18°C</span>&nbsp;-&nbsp;
                     <span className="text-gray-500">32°C</span>
                  </div>
                  <div className="description">Light Rain</div>
               </div>
            </div> */}

            {data.list.slice(0, days).map((item, id) => (
               <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-100/80 transition-colors" key={id}>
                  <p className="font-medium">{forecastDays[id]}</p>

                  <div className="icon">
                     <img src={`icons/${item.weather[0].icon}.png`} alt="Icon" />
                  </div>

                  <div className="text-center">
                     <div className="flex flex-wrap items-end justify-center">
                        <span className="max">{Math.round(item.main.temp_max)}°C</span>&nbsp;-&nbsp;<span className="min"> {Math.round(item.main.temp_min)}°C</span>
                     </div>
                     <div className="description">{item.weather[0].description}</div>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
}
