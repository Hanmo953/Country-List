
import './App.css'
import countries from "world-countries";
import CountryInfo from './CountryInfo';
import { useState } from "react";

function App() {
  console.log("hello world");
console.log(countries);

const top15 = countries;

const sortCountry = top15.sort((a, b) => b.area - a.area);
const sliceCountry = sortCountry.slice(0,16);
const filterCountry = sliceCountry.filter((antartica) => antartica.name.common !== "Antarctica");
console.log(top15);
const listCountry = filterCountry.map(country => <CountryInfo data = {country} largestCountry = {filterCountry[0]} key={country.cca3}/>)
return (
    <>
      <div className="body">

        {listCountry}
         
      </div>
    </>
  )
}

export default App
