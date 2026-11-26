import { useContext } from "react";
import { contextTablero } from "../context/TableroContext";

export default function Cartel(){
    const{jugador} = useContext(contextTablero);
    let ficha;
    if(!jugador){
        ficha = "rojas";
    }else{
        ficha = "amarillas"
    }

    return(
        <>
        <h1>Ganan las {ficha}</h1>
        </>
    )
}