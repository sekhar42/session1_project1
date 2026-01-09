import { useState ,useEffect } from "react"
import './card.css'

function Card(){
    const [countries, setCountries]=useState([])

useEffect(()=>{
    let fetchCountries = async()=>{
        try {
            const response = await fetch("https://xcountries-backend.labs.crio.do/all")
            let data = await response.json();
            setCountries(data)
        } catch (error) {
            console.error("Error fetching data: ", error);
        }
    };
    fetchCountries();

},[]);
// console.log(countries);
 return(
   <div className="container">
    {countries.map((country)=>{
        return(        
        <div className="card" key={country.abbr}>
            <img src= {country.flag} alt="alt={`Flag of ${country.name}`}"
            className="flag"
            />
            <p>{country.name}</p>
        </div>)
    })}
   </div>
    )
}
export default Card