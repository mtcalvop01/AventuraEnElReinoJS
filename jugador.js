import { groupBy } from './utils/utils.js';

export class Jugador {
    constructor(nombre){
        this.nombre = nombre;
        this.puntos = 0;
        this.inventario = [];
        this.vidaMax = 100;
        this.vida = this.vidaMax;
    }

    añadirItem(item){
        this.inventario.push(structuredClone(item));
    }

    ganarPuntos(cantidad){
        this.puntos += cantidad;
    }

    get ataqueTotal(){
        return this.inventario.reduce((total, item) => total + (item.bonus.ataque || 0), 0);
    }

    get defensaTotal(){
        return this.inventario.reduce((total, item) => total + (item.bonus.defensa || 0), 0);
    }

    inventarioPorTipo(){
        return groupBy(this.inventario, item => item.tipo);
    }

    mostrarJugador(){
        return `
👤 ${this.nombre}
❤️ Vida: ${this.vida}/${this.vidaMax}
⭐ Puntos: ${this.puntos}
⚔️ Ataque total: ${this.ataqueTotal}
🛡️ Defensa total: ${this.defensaTotal}
🎒 Inventario: ${this.inventario.length > 0
            ? this.inventario.map(item => item.nombre).join(', ')
            : 'Vacío'}
        `;
    }
}
