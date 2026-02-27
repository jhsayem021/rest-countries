import React from 'react';

const Country = ({ country }) => {
    const { name, flags, capital
        ,  population, region } = country
    console.log(flags?.flags?.png)
    return (
        <div class="card bg-base-100 w-96 shadow-lg border-1 border-[#4F4F4F]">
            <figure>
                <img className='h-[200px] w-full'
                    src={flags?.flags?.png}
                    alt="Shoes" />
            </figure>
            <div class="card-body">
                <h2 class="card-title">{name.common}</h2>
                <div className='flex justify-between'>
                    <div>
                        <p>Capital: {capital.capital[0]} </p>
                        <p>Population: {population.population}</p>
                        <p>Region: {region.region}</p>
                    </div>
                    <div>
                        {/* <p>currencies: {currencies
                            .currencies?.currencies.foreach(currency=>{currency.symbol})
                        }</p> */}
                        {/* <p>languages: {languages.languages.foreach(language=>{language.cca3.cca3})}</p> */}
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Country;