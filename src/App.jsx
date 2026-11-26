
import { useContext } from 'react'
import Tablero from './componentes/Tablero'
import './App.css'
import { contextTablero } from './context/TableroContext'
import Cartel from './componentes/Cartel'
import Historial from './componentes/Historial'

function App() {
  const { ganador, reiniciarPartida, jugador } =
    useContext(contextTablero)

  return (
    <main className="app">
      <section className="contenedor-juego">

        <header className="encabezado">
          <h1>1-4 EN LÍNEA</h1>
        </header>

        <div className="historial">
          <Historial />
        </div>
        <div className="controles">
          {ganador ? (
            <>
              <Cartel ganador={jugador} />
              <button
                className="boton-principal"
                onClick={reiniciarPartida}
              >
                ↻ Jugar de nuevo
              </button>
            </>
          ) : (
            <button
              className="boton-secundario"
              onClick={reiniciarPartida}
            >
              ↻ Reiniciar partida
            </button>
          )}
        </div>

        <div className="tablero-contenedor">
          <Tablero />
        </div>

      </section>
    </main>
  )
}

export default App
