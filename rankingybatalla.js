/**
 * Función de batalla entre un jugador y un enemigo.
 * @param {Jugador} jugador - Instancia del jugador.
 * @param {Enemigo|Jefe} enemigo - Instancia del enemigo o jefe.
 */
export function batalla(jugador, enemigo) {

    // Calculamos ataque del jugador y del enemigo
    let ataqueJugador = jugador.ataqueTotal;
    let ataqueEnemigo = enemigo.nivelataque;

    // Si el enemigo es un jefe, aplicamos multiplicador
    if (enemigo.multiplicadorDanio) {
        ataqueEnemigo = ataqueEnemigo * enemigo.multiplicadorDanio;
    }

    // El jugador ataca primero
    enemigo.vida = enemigo.vida - ataqueJugador;
    if (enemigo.vida <= 0) {
        enemigo.vida = 0;
        jugador.ganarPuntos(50); // puntos por victoria
    } else {
        // El enemigo contraataca
        let danioRecibido = ataqueEnemigo - jugador.defensaTotal;
        if (danioRecibido < 0) {
            danioRecibido = 0;
        }

        jugador.vida = jugador.vida - danioRecibido;
        if (jugador.vida < 0) {
            jugador.vida = 0;
        }

    }

}

/**
 * Mostrar ranking final de los jugadores.
 * @param {Jugador[]} jugadores - Lista de jugadores.
 */
export function mostrarRanking(jugadores) {

    // Copiamos el array para no modificar el original
    let jugadoresOrdenados = jugadores.slice();

    // Ordenamos manualmente por puntos (forma larga)
    for (let i = 0; i < jugadoresOrdenados.length - 1; i++) {
        for (let j = i + 1; j < jugadoresOrdenados.length; j++) {
            if (jugadoresOrdenados[j].puntos > jugadoresOrdenados[i].puntos) {
                let temp = jugadoresOrdenados[i];
                jugadoresOrdenados[i] = jugadoresOrdenados[j];
                jugadoresOrdenados[j] = temp;
            }
        }
    }

    // Mostramos el ranking
    for (let k = 0; k < jugadoresOrdenados.length; k++) {
        let jugador = jugadoresOrdenados[k];
        let nivel = 'Rookie';
        if (jugador.puntos >= 50) {
            nivel = 'Pro';
        }
    }
}
