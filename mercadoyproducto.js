import { EUR } from './utils/utils.js';

export class Producto {
    constructor(nombre, precio, rareza, tipo, bonus){
        this.nombre = nombre;
        this.precio = precio;
        this.rareza = rareza;
        this.tipo = tipo;
        this.bonus = bonus;
    }

    presentar(){
        let bonusTexto = "";
        for(const clave in this.bonus){
            bonusTexto += `${clave} + ${this.bonus[clave]}, `;
        }
        bonusTexto = bonusTexto.slice(0, -2);
        return `${this.nombre} [${this.rareza}] (${this.tipo}) - ${EUR.format(this.precio)} - ${bonusTexto}`;
    }

    aplicarDescuento(porcentaje){
        if(porcentaje < 0) porcentaje = 0;
        if(porcentaje > 100) porcentaje = 100;
        const nuevoPrecio = Math.round(this.precio * (1 - porcentaje / 100));
        return new Producto(this.nombre, nuevoPrecio, this.rareza, this.tipo, this.bonus);
    }
}

export const mercado = [
    new Producto("Espada de Hierro", 1200, "común", "arma", { ataque: 5 }),
    new Producto("Armadura de Cuero", 950, "común", "armadura", { defensa: 3 }),
    new Producto("Poción de Vida", 500, "común", "consumible", { curacion: 20 }),
    new Producto("Espada de Fuego", 2500, "raro", "arma", { ataque: 12 }),
    new Producto("Escudo del Dragón", 2800, "raro", "armadura", { defensa: 10 }),
    new Producto("Espada Legendaria", 5500, "legendario", "arma", { ataque: 25 }),
    new Producto("Armadura Sagrada", 5000, "legendario", "armadura", { defensa: 20 })
];
