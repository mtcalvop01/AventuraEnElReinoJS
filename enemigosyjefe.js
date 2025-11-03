export class Enemigo {
    constructor(nombre, tipo, nivelataque, vida){
        this.nombre = nombre;
        this.tipo = tipo; // 'Enemigo' o 'Jefe'
        this.nivelataque = nivelataque;
        this.vida = vida;
    }
}

export class Jefe extends Enemigo {
    constructor(nombre, nivelataque, vida, habilidadEspecial, multiplicadorDanio = 2){
        super(nombre, 'Jefe', nivelataque, vida);
        this.habilidadEspecial = habilidadEspecial;
        this.multiplicadorDanio = multiplicadorDanio;
    }

    presentacion(){
        return `Me llamo ${this.nombre}, soy un ${this.tipo}. Ataque: ${this.nivelataque}, Vida: ${this.vida}, Habilidad especial: ${this.habilidadEspecial}, Multiplicador daño: ${this.multiplicadorDanio}`;
    }
}
