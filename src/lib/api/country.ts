import { CountryVectorS } from "@/types";
import { api } from "./axios"

export const getCountryByName = async (name: string) => {
    const response = await api.get<CountryVectorS>(`name/${name}?fullText=true&fields=name,flag,capital,region,population,languages`);
    return response.data[0];
};