import { useRouter } from "next/navigation";
import "./style.css";

export const CountryCard = (params: {name: string, flag: string}) => {

    const router = useRouter();
    const URL = "/" + params.name.toLowerCase();

    return(
        <div>
            <button className="button" onClick={()=>{router.push(URL);}}>
                {params.flag} {params.name}
            </button>
        </div>
    )
}