import React, { use } from 'react';
import Country from './Country';

const Countries = ({CountryPromise}) => {
    const countriesData = use(CountryPromise)
    const countries = countriesData.countries;
    console.log(countries)

    return (
        <div>
            <h1>All Countries</h1>
            <div className=' grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
                {
                    countries.map(country =><Country
                    country={country}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;