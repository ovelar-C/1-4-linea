import { createContext, useState } from "react";


export const contextTablero = createContext();
export default function TableroContext({ children }) {
    const [tablero, setTablero] = useState(
        Array.from({ length: 6 }, () => Array(7).fill(0))
    );
    const [jugador, setJugador] = useState(true);
    const [ganador, setGanador] = useState(false);
    const [rojas, setRojas] = useState(0);
    const [amarillas, setAmarillas] = useState(0);

    function reiniciarPartida() {
        setTablero(
            Array.from({ length: 6 }, () => Array(7).fill(0))
        );
        setJugador(true); // Empieza nuevamente el rojo
        setGanador(false);
        
    }
    return (
        <>
            <contextTablero.Provider value={{
                tablero, setTablero,
                jugador, setJugador,
                ganador, setGanador,
                setAmarillas, amarillas,
                setRojas, rojas,
                reiniciarPartida
            }}>
                {children}
            </contextTablero.Provider>
        </>
    )
}