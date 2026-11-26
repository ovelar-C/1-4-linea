
import { useContext } from "react";
import deteccion from "./useDeteccion";
import { contextTablero } from "../context/TableroContext";
import useQuienGano from "./useWhoWon";

export default function useAgregar() {
    const { tablero, setTablero, jugador, setJugador, ganador } = useContext(contextTablero)
    const quienGano = useQuienGano();

    function agregar(coorJ) {
        if(ganador) return;

        let nuevoTablero = revisarTablero(coorJ);
        setTablero(nuevoTablero);
        setJugador(!jugador);
    }
    function revisarTablero(coorJ) {
        const nuevoTablero = tablero.map(fila => [...fila]);
        for (let i = nuevoTablero.length - 1; i >= 0; i--) {
            if (nuevoTablero[i][coorJ] === 0) {
                nuevoTablero[i][coorJ] = jugador;
                let ganador = deteccion(nuevoTablero, jugador, i, coorJ);
                if (ganador !== undefined) {
                    quienGano(ganador);
                }
                break;
            }
        }
        return nuevoTablero;
    }
    return agregar;
}