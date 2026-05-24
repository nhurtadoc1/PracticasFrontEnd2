'use client';
import { getCountryByName } from "@/lib/api/country"
import { CountryS } from "@/types";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./style.css";

const CountryPage = () => {

  const { name } = useParams();
  const router = useRouter();

  const [country, setCountry] = useState<CountryS|null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(()=>{
      getCountryByName(String(name)).then((res)=>{
          setCountry(res);
      }).catch((e:AxiosError)=>{
          setError(e.message)
      }).finally(()=>{
          setLoading(false);
      })
  },[name]);

  return (
      <div className="countrycard">
          <h1>Specific Country</h1>
          {!country && loading && <h1>Loading...</h1>}
          {country &&
          (<>
              <p><b>Name: </b>{country.name.official}</p>
              <p><b>Flag: </b>{country.flag}</p>
              <p><b>Capital: </b>{country.capital}</p>
              <p><b>Region: </b>{country.region}</p>
              <p><b>Population: </b>{country.population}</p>
              <p><b>Languages: </b>{country.languages ? Object.values(country.languages).join(", ") : "None"}</p>
              <button className="countrycardbutton" onClick={()=>{router.back();}}>Return</button>
          </>)}
          {error && <h2>{error}</h2>}
      </div>
  )
};

export default CountryPage;