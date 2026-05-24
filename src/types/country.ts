export type CountryT = {
    flag: string,
    name: {
        common: string;
    };
}

export type CountryS = {
    flag: string,
    name: {
        official: string;
    };
    capital: string;
    region: string;
    population: number;
    languages: string[];
}

export type CountryVectorS = CountryS[]