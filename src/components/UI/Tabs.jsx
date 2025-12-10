import { useState } from "react";
import Forecast from "../Forecast";

export default function Tabs({ data }) {
   const [toogle, setToogle] = useState(3);
   const tabs = [
      { label: "3 days", days: 3 },
      { label: "5 days", days: 5 },
      { label: "7 days", days: 7 },
   ];

   return (
      <div>
         <div className="navigation">
            {tabs.map((item, id) => (
               <button key={id} className={toogle === id + 1 ? "tabsLink active" : "tabsLink"} onClick={() => setToogle(id + 1)}>
                  {item.label}
               </button>
            ))}

            <button onClick={() => setToogle(3)}>Cancel</button>
         </div>

         <div className="mt-4">
            <Forecast data={data} days="5" />
         </div>
      </div>
   );
}
