
import { useContext } from "react"
import { contextTablero } from "../context/TableroContext"
import styles from "../css/historial.module.css"

export default function Historial() {
    const { rojas, amarillas } = useContext(contextTablero)

    return (
        <section className={styles.historial}>

            <h2 className={styles.titulo}>MARCADOR</h2>

            <div className={styles.jugadores}>

                <div className={styles.jugadorRojo}>
                    <div className={styles.fichaRoja}></div>
                    <span>ROJAS</span>
                    <strong>{rojas}</strong>
                </div>

                <div className={styles.separador}>VS</div>

                <div className={styles.jugadorAmarillo}>
                    <div className={styles.fichaAmarilla}></div>
                    <span>AMARILLAS</span>
                    <strong>{amarillas}</strong>
                </div>

            </div>

        </section>
    )
}
