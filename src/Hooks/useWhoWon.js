import { useContext } from "react";
import { contextTablero } from "../context/TableroContext";

export default function useQuienGano() {
    const {setGanador, setAmarillas, setRojas,rojas,amarillas} = useContext(contextTablero);

    function quiengano(jugador) {
        setGanador(true);
        if (jugador) {
            setRojas(rojas => rojas +1);
            return;
        } else {
            setAmarillas(amarillas => amarillas +1);
            return;
        }
    }
    return quiengano;
}