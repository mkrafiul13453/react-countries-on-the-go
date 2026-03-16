import React, { useState } from 'react';
import "./Country.css"

const Country = ({country}) => {
    // console.log(country);

    const [visited,setVisited] = useState(false);

    const handelVisited = () => {
        // setVisited(visited?false:true);
        setVisited(!visited);
    }

    return (
        <div className={`country ${visited&& "country-visited"}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p>Name: {country.name.common}</p>
            <p>Population: {country.population.population}</p>
            <p>Capital: {country.capital.capital}</p>
            <p>Region: {country.region.region}</p>
            <p>Area: {country.area.area} 
                 {
                    country.area.area>30000 ? "Big country":"Small country"
                };
            </p>
            <p>Continents: {country.continents.continents}</p>
            <button onClick={handelVisited}>
                {visited?"Visited":"Not Visited"};  
            </button>
        </div>
    );
};

export default Country;