'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api/axios";
import { CountryT } from "@/types";
import "./globals.css";
import { CountryCard } from "@/components/CountryCard";

const Home = () => {
  const router = useRouter();

  const [countries, setCountries] = useState<CountryT[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");

  const fetchCountries = async (search: string) => {
    setLoading(true);
    await api
      .get(search != "" ? `name/${search}?fields=name,flag` : `all?fields=name,flag`)
      .then((e) => setCountries(e.data))
      .catch((e) => {setError(`Error al obtener los datos: ${e}`);})
      .finally(() => {setLoading(false);});
  };

  useEffect(() => {
    fetchCountries(search);
  }, [search]);

  return (
    <div className="container">
      <h1>Country Thing</h1>
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
      {loading && <h2>Loading...</h2>}
      {!loading && countries?
        countries.map((e, index) => <CountryCard name={e.name.common} flag={e.flag} key={index}></CountryCard>) : <h3>Error: Search not Found</h3>}
    </div>
  );
}

export default Home;