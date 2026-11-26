export default function deteccion(tablero, jugador, coorI, coorJ) {
    let contador = 0;
    const filas = tablero.length;
    const columnas = tablero[0].length;

        // revisamos la fila
        for(let j = 0 ; j < columnas ; j++){
            console.log("posicion", coorI,j)
            if(tablero[coorI][j] === jugador){
                contador++;
            }else{
                contador = 0;
            }
            if(contador === 4){
                console.log("el jugador gano",jugador)
                return jugador;
            }
        }
        contador = 0;
        //ressivamos la columna
        for(let i = 0; i < filas; i++){
            if(tablero[i][coorJ] === jugador){
                contador++;
            }else{
                contador = 0;
            }
            if(contador === 4){
                return jugador;
            }
        }
        //recorrer diagonalmente
        for(let i = 0; i < filas ; i++){
            for(let j = 0 ; j < columnas ; j++){
                contador=0;
                for(let k = 0; k < 4 ; k++){
                    if(
                        i +k < filas &&
                        j +k < columnas &&
                        tablero[i + k][j + k] === jugador
                    ){
                        contador++;
                    }else{
                        break;
                    }
                }
                if(contador === 4){
                    console.log("gano diagonalmente el jugador ",jugador);
                    return jugador;
                }
            }
        }
        for(let i = filas -1; i >= 0 ; i--){
            for(let j = 0 ; j < columnas ; j++){
                contador=0;
                for(let k = 0; k < 4 ; k++){
                    if(
                        i -k >= 0 &&
                        j + k >=0 &&
                        tablero[i - k][j + k] === jugador
                    ){
                        contador++;
                    }else{
                        break;
                    }
                }
                if(contador === 4){
                    console.log("gano diagonalmente el jugador ",jugador);
                    return jugador;
                }
            }
        }
    }