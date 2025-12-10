import React, { useState, useEffect } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import { GEOPOSITION_API_URL, geoApiOptions } from "../../api/api";

export default function Search({ onSearchChange }) {
   const [search, setSearch] = useState(null);

   useEffect(() => {
      const loadDefaultCity = () => {
         fetch(`${GEOPOSITION_API_URL}/cities?namePrefix=Delhi`, geoApiOptions)
            .then((response) => response.json())
            .then((response) => {
               if (response.data && response.data.length > 0) {
                  const delhi = response.data.find((city) => city.name === "Delhi" && city.countryCode === "IN") || response.data[0];
                  const defaultOption = {
                     value: `${delhi.latitude} ${delhi.longitude}`,
                     label: `${delhi.name}, ${delhi.countryCode}`,
                  };
                  setSearch(defaultOption);
                  onSearchChange(defaultOption);
               }
            })
            .catch((err) => console.log(err));
      };
      loadDefaultCity();
   }, []);

   const customStyles = {
      control: (provided, state) => ({
         ...provided,
         backgroundColor: "transparent",
         borderRadius: "10px",
         fontWeight: "Medium",
         border: "none",
      }),
      menu: (provided, state) => ({
         ...provided,
         backgroundColor: "rgba(71, 147, 255, 0.2)",
         border: "none",
      }),
      option: (provided, state) => ({
         ...provided,
         backgroundColor: state.isFocused ? "#3699FF" : null,
         color: state.isFocused ? "white" : null,
      }),
   };

   const loadOptions = (inputValue) => {
      return fetch(`${GEOPOSITION_API_URL}/cities?namePrefix=${inputValue}`, geoApiOptions)
         .then((response) => response.json())
         .then((response) => {
            if (response.data && Array.isArray(response.data)) {
               return {
                  options: response.data.map((city) => ({
                     value: `${city.latitude} ${city.longitude}`,
                     label: `${city.name}, ${city.countryCode}`,
                  })),
               };
            }
            return { options: [] };
         })
         .catch((err) => {
            console.log(err);
            return { options: [] };
         });
   };

   const handleOnSearch = (searchData) => {
      setSearch(searchData);
      onSearchChange(searchData);
   };

   return (
      <>
         <div className="search_wrap">
            <button>
               <svg width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="search">
                  <path d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9" stroke="currentColor" strokeWidth="1.333" strokeLinejoin="round"></path>
               </svg>
            </button>
            <AsyncPaginate debounceTimeout={600} value={search} onChange={handleOnSearch} loadOptions={loadOptions} styles={customStyles} className="inputSearch" placeholder="Seacrh for city" />
         </div>
      </>
   );
}
