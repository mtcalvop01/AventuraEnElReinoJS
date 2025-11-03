import { Jugador } from './jugador.js';
import { mercado } from './mercadoyproducto.js';
import { Enemigo, Jefe } from './enemigosyjefe.js';
import { batalla } from './rankingybatalla.js';

const app = document.getElementById('app');
let jugadorActual;
let numeroEscenaActual = 1;
let listaEnemigos = [];
let indiceBatallaActual = 0;

function cambiarEscena(numeroEscena) {
  numeroEscenaActual = numeroEscena;
  app.innerHTML = "";
  if (numeroEscena === 1) escenaCrearJugador();
  if (numeroEscena === 2) escenaMercado();
  if (numeroEscena === 3) escenaEstadoJugador();
  if (numeroEscena === 4) escenaMostrarEnemigos();
  if (numeroEscena === 5) escenaBatallas();
  if (numeroEscena === 6) escenaResultadoFinal();
}

// ========== ESCENA 1 ==========
function escenaCrearJugador() {
  const contenedorEscena = document.createElement('div');
  contenedorEscena.innerHTML = `
    <h2>👤 Jugador</h2>
    <p>Nombre: Teresa</p>
    <p>Vida: 100</p>
    <button id="botonContinuar">Continuar</button>
  `;

  // Crear jugador Teresa con 100 puntos de vida, 0 puntos y 0 ataque
  jugadorActual = new Jugador("Teresa", 100, 0, 0);

  // Evento del botón
  contenedorEscena.querySelector('#botonContinuar').addEventListener('click', () => {
    // Aquí puedes llamar a la función siguiente, por ejemplo abrir el mercado
    escenaMercado(); 
  });

  // Mostrar en el contenedor principal
  app.append(contenedorEscena);
}




// ========== ESCENA 2 ==========
function escenaMercado() {
  const contenedorEscena = document.createElement('div');
  contenedorEscena.innerHTML = `<h2>🏪 Escena 2: Mercado</h2>`;

  const descuentosPorRareza = {
    común: Math.floor(Math.random() * 20),
    raro: Math.floor(Math.random() * 30),
    legendario: Math.floor(Math.random() * 40)
  };

  const productosSeleccionados = new Set();

  mercado.forEach((productoActual, indiceProducto) => {
    const descuentoActual = descuentosPorRareza[productoActual.rareza];
    const productoConDescuento = productoActual.aplicarDescuento(descuentoActual);

    const tarjetaProductoDiv = document.createElement('div');
    tarjetaProductoDiv.className = "producto";
    tarjetaProductoDiv.innerHTML = `
      <p>${productoConDescuento.presentar()} (Descuento ${descuentoActual}%)</p>
      <button id="botonSeleccionarProducto${indiceProducto}">Seleccionar / Quitar</button>
    `;

    tarjetaProductoDiv.querySelector(`#botonSeleccionarProducto${indiceProducto}`).addEventListener('click', () => {
      if (productosSeleccionados.has(productoConDescuento)) {
        productosSeleccionados.delete(productoConDescuento);
        tarjetaProductoDiv.classList.remove('seleccionado');
      } else {
        productosSeleccionados.add(productoConDescuento);
        tarjetaProductoDiv.classList.add('seleccionado');
      }
    });

    contenedorEscena.append(tarjetaProductoDiv);
  });

  const botonConfirmarCompra = document.createElement('button');
  botonConfirmarCompra.textContent = "Confirmar compra";
  botonConfirmarCompra.addEventListener('click', () => {
    productosSeleccionados.forEach(producto => jugadorActual.añadirItem(producto));
    cambiarEscena(3);
  });
  contenedorEscena.append(botonConfirmarCompra);

  app.append(contenedorEscena);
}

// ========== ESCENA 3 ==========
function escenaEstadoJugador() {
  const contenedorEscena = document.createElement('div');
  contenedorEscena.innerHTML = `
    <h2>🎒 Escena 3: Estado del jugador</h2>
    <pre>${jugadorActual.mostrarJugador()}</pre>
    <button id="botonContinuarEscena4">Continuar</button>
  `;
  contenedorEscena.querySelector('#botonContinuarEscena4').addEventListener('click', () => cambiarEscena(4));
  app.append(contenedorEscena);
}

// ========== ESCENA 4 ==========
function escenaMostrarEnemigos() {
  const contenedorEscena = document.createElement('div');
  listaEnemigos = [
    new Enemigo("Goblin", "Enemigo", 15, 50),
    new Enemigo("Orco", "Enemigo", 25, 80),
    new Enemigo("Troll", "Enemigo", 35, 120),
    new Jefe("Dragón", 30, 200, "Llama infernal", 2)
  ];
  contenedorEscena.innerHTML = `<h2>👹Enemigos</h2>`;
  listaEnemigos.forEach(enemigoActual => {
    contenedorEscena.innerHTML += `<p>${`${enemigoActual.nombre} (${enemigoActual.tipo}) - Ataque: ${enemigoActual.nivelataque}, Vida: ${enemigoActual.vida}`}</p>`;
  });
  const botonIniciarBatallas = document.createElement('button');
  botonIniciarBatallas.textContent = "Iniciar batallas";
  botonIniciarBatallas.addEventListener('click', () => cambiarEscena(5));
  contenedorEscena.append(botonIniciarBatallas);
  app.append(contenedorEscena);
}

// ========== ESCENA 5 ==========
function escenaBatallas() {
  const contenedorEscena = document.createElement('div');
  const enemigoActual = listaEnemigos[indiceBatallaActual];
  contenedorEscena.innerHTML = `<h2>⚔️Batalla contra ${enemigoActual.nombre}</h2>`;

  // Ejecutar batalla y mostrar resultados
  let textoResultado = "";
  let ataqueJugadorTotal = jugadorActual.ataqueTotal;
  let ataqueEnemigoTotal = enemigoActual.nivelataque;

  if (enemigoActual.multiplicadorDanio) {
    ataqueEnemigoTotal *= enemigoActual.multiplicadorDanio;
  }

  enemigoActual.vida -= ataqueJugadorTotal;
  if (enemigoActual.vida <= 0) {
    enemigoActual.vida = 0;
    jugadorActual.ganarPuntos(50);
    textoResultado = `🎉 ${jugadorActual.nombre} ha vencido a ${enemigoActual.nombre}!`;
  } else {
    let danioRecibidoPorJugador = ataqueEnemigoTotal - jugadorActual.defensaTotal;
    if (danioRecibidoPorJugador < 0) danioRecibidoPorJugador = 0;
    jugadorActual.vida -= danioRecibidoPorJugador;
    if (jugadorActual.vida < 0) jugadorActual.vida = 0;
    textoResultado = `💥 ${enemigoActual.nombre} contraataca! Daño recibido: ${danioRecibidoPorJugador}`;
  }

  contenedorEscena.innerHTML += `
    <p>${textoResultado}</p>
    <pre>${jugadorActual.mostrarJugador()}</pre>
  `;

  const botonSiguienteBatalla = document.createElement('button');
  botonSiguienteBatalla.textContent = (indiceBatallaActual < listaEnemigos.length - 1) ? "Siguiente batalla" : "Ver resultado final";
  botonSiguienteBatalla.addEventListener('click', () => {
    indiceBatallaActual++;
    if (indiceBatallaActual < listaEnemigos.length) cambiarEscena(5);
    else cambiarEscena(6);
  });
  contenedorEscena.append(botonSiguienteBatalla);
  app.append(contenedorEscena);
}

// ========== ESCENA 6 ==========
function escenaResultadoFinal() {
  const contenedorEscena = document.createElement('div');
  const nivelJugadorFinal = jugadorActual.puntos >= 50 ? "Pro" : "Rookie";
  contenedorEscena.innerHTML = `
    <h2>🏁Resultado Final</h2>
    <p>${jugadorActual.nombre} ha conseguido ${jugadorActual.puntos} puntos.</p>
    <p>Nivel alcanzado: <strong>${nivelJugadorFinal}</strong></p>
    <button id="botonReiniciarJuego">Volver a empezar</button>
  `;
  contenedorEscena.querySelector('#botonReiniciarJuego').addEventListener('click', () => location.reload());
  app.append(contenedorEscena);
}

// Iniciar juego
cambiarEscena(1);

