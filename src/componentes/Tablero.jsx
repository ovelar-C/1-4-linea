
import { useContext, useState } from "react"
import styles from "../css/tablero.module.css"
import useAgregar from "../Hooks/useAgregar"
import { contextTablero } from "../context/TableroContext"

export default function Tablero() {
    const { tablero } = useContext(contextTablero)
    const agregar = useAgregar()

    const [columna, setColumna] = useState(null)

    function hola(dato) {
        setColumna(dato)
    }

    return (
        <section className={styles.tablero}>
            {tablero.map((fila, i) => (
                <div key={i} className={styles.fila}>
                    {fila.map((ficha, j) => (
                        <div
                            key={j}
                            title="Colocar ficha"
                            className={`
                                ${styles.columna}
                                ${columna === j ? styles.seleccionada : ""}
                            `}
                            onMouseEnter={() => hola(j)}
                            onClick={() => agregar(j)}
                            onMouseLeave={() => hola(null)}
                        >
                            <div
                                className={`
                                    ${styles.ficha}
                                    ${ficha === true ? styles.fichaO : ""}
                                    ${ficha === false ? styles.fichaX : ""}
                                `}
                            />
                        </div>
                    ))}
                </div>
            ))}
        </section>
    )
}
