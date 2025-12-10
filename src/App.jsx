import "./App.css";
import { useWeatherData } from "./hooks/useWeatherData";
import Header from "./components/Header";
import CurrentWeather from "./components/CurrentWeather";
import CurrentWeatherDescription from "./components/CurrentWeatherDescription/CurrentWeatherDescription";
import Tabs from "./components/UI/Tabs";
import Forecast from "./components/Forecast";

function App() {
   const [currentWeather, forecastWeather, handleOnSearchChange] = useWeatherData();

   return (
      <>
         <div className="bg_weather"></div>
         <div className="container mx-auto bg-sk">
            <Header onSearchChange={handleOnSearchChange} />
            <main className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
               {currentWeather && <CurrentWeather data={currentWeather} />}
               {forecastWeather && <Forecast data={forecastWeather} days="5" />}
            </main>
         </div>
      </>
   );
}

export default App;
