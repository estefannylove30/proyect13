/*
  Archivo de JavaScript para la guía educativa.
  Enfatiza eventos (acciones del usuario), funciones (código que responde)
  y la relación entrada-proceso-salida en cada actividad.
*/

document.addEventListener("DOMContentLoaded", function () {
  // --- Menú responsive ---
  // Evento: clic del usuario en el botón del menú.
  // Entrada: el clic.
  // Proceso: alternar la clase que muestra u oculta la lista.
  // Salida: el menú se despliega o se oculta.
  const navPrincipal = document.querySelector(".nav-principal");
  const botonMenu = document.querySelector(".boton-menu");

  if (navPrincipal && botonMenu) {
    botonMenu.addEventListener("click", function () {
      navPrincipal.classList.toggle("menu-abierto");
    });
  }

  // --- Explicaciones interactivas ---
  const botonesExplicacion = document.querySelectorAll(".boton-explicacion");
  botonesExplicacion.forEach(function (boton) {
    boton.addEventListener("click", function () {
      // Entrada: clic.
      const idObjetivo = boton.getAttribute("data-objetivo");
      const caja = document.getElementById(idObjetivo);
      if (!caja) return;
      const estaOculto = caja.hasAttribute("hidden");
      // Proceso: mostrar u ocultar cambiando el atributo hidden.
      if (estaOculto) {
        caja.removeAttribute("hidden");
        boton.textContent = "Ocultar explicación";
      } else {
        caja.setAttribute("hidden", "hidden");
        boton.textContent = "Mostrar explicación";
      }
      // Salida: la explicación aparece o desaparece.
    });
  });

  // --- Mini ejemplo de evento y función ---
  const botonEjemplo = document.getElementById("boton-ejemplo-funcion");
  const mensajeEvento = document.getElementById("mensaje-evento");

  if (botonEjemplo && mensajeEvento) {
    botonEjemplo.addEventListener("click", function () {
      // Entrada: el clic.
      // Proceso: crear un mensaje.
      const texto = "Detectamos el evento clic y ejecutamos una función.";
      // Salida: mostrar en pantalla.
      mensajeEvento.textContent = texto;
    });
  }

  // --- Test de opción múltiple base ---
  const botonValidar = document.getElementById("boton-validar");
  const resultadoTest = document.getElementById("resultado-test");

  function validarRespuesta() {
    // Entrada: radio seleccionado.
    const seleccion = document.querySelector('input[name="pregunta-html"]:checked');
    if (!resultadoTest) return;
    if (!seleccion) {
      resultadoTest.textContent = "Selecciona una opción antes de validar.";
      resultadoTest.style.color = "#b00020";
      return;
    }
    // Proceso: comparar con la respuesta correcta.
    if (seleccion.value === "opcion2") {
      resultadoTest.textContent = "Correcto: primero HTML, luego CSS, y probar en el navegador.";
      resultadoTest.style.color = "#0b4f6c";
    } else {
      resultadoTest.textContent = "Revisa el orden. Empieza creando el HTML, luego enlaza CSS.";
      resultadoTest.style.color = "#b00020";
    }
    // Salida: mensaje en pantalla.
  }

  if (botonValidar) {
    botonValidar.addEventListener("click", validarRespuesta);
  }

  // --- Preguntas rápidas reutilizando una función genérica ---
  function validarPregunta(nombrePregunta, respuestaCorrecta, idResultado) {
    // Entrada: opción marcada por el estudiante.
    const seleccion = document.querySelector(`input[name="${nombrePregunta}"]:checked`);
    const salida = document.getElementById(idResultado);
    if (!salida) return;
    if (!seleccion) {
      salida.textContent = "Selecciona una opción antes de validar.";
      salida.style.color = "#b00020";
      return;
    }
    // Proceso: comparar con la respuesta correcta.
    if (seleccion.value === respuestaCorrecta) {
      salida.textContent = "Correcto. ¡Bien pensado!";
      salida.style.color = "#0b4f6c";
    } else {
      salida.textContent = "Revisa tu respuesta. Observa la teoría y vuelve a intentar.";
      salida.style.color = "#b00020";
    }
    // Salida: retroalimentación visible.
  }

  const botonParrafo = document.getElementById("boton-parrafo");
  if (botonParrafo) {
    botonParrafo.addEventListener("click", function () {
      validarPregunta("pregunta-parrafo", "opcion2", "resultado-parrafo");
    });
  }

  const botonBody = document.getElementById("boton-body");
  if (botonBody) {
    botonBody.addEventListener("click", function () {
      validarPregunta("pregunta-body", "opcion2", "resultado-body");
    });
  }

  const botonAlgoritmo = document.getElementById("boton-algoritmo");
  if (botonAlgoritmo) {
    botonAlgoritmo.addEventListener("click", function () {
      validarPregunta("pregunta-algoritmo", "opcion2", "resultado-algoritmo");
    });
  }

  // --- Juego 1: Tres en raya ---
  const casillas = Array.from(document.querySelectorAll(".casilla"));
  const mensaje3Raya = document.getElementById("mensaje-3raya");
  const turnoActual = document.getElementById("turno-actual");
  const botonReiniciarTres = document.getElementById("reiniciar-3raya");

  // Representación del tablero: arreglo de 9 posiciones, cada una puede ser "X", "O" o "" (vacío).
  const estadoTres = {
    tablero: Array(9).fill(""),
    jugador: "X",
    juegoTerminado: false,
  };

  function actualizarVistaTres() {
    // Entrada: estado del tablero.
    // Proceso: pintar cada casilla según el arreglo.
    casillas.forEach(function (casilla, indice) {
      casilla.textContent = estadoTres.tablero[indice];
    });
    // Salida: la cuadrícula refleja el estado actual.
    if (turnoActual) turnoActual.textContent = estadoTres.jugador;
  }

  function verificarGanador(tablero) {
    // Algoritmo: revisar combinaciones ganadoras (filas, columnas, diagonales).
    const combinaciones = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const combo of combinaciones) {
      const [a, b, c] = combo;
      if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
        return tablero[a]; // ganador encontrado
      }
    }
    return null; // no hay ganador
  }

  function marcarCasilla(indice) {
    // Entrada: índice de casilla donde el jugador hace clic.
    if (estadoTres.juegoTerminado || estadoTres.tablero[indice]) {
      return; // ya hay algo o el juego terminó
    }
    estadoTres.tablero[indice] = estadoTres.jugador;
    actualizarVistaTres();

    // Proceso: comprobar ganador o empate.
    const ganador = verificarGanador(estadoTres.tablero);
    if (ganador) {
      estadoTres.juegoTerminado = true;
      if (mensaje3Raya) mensaje3Raya.textContent = "Ganó " + ganador;
      return; // Salida: mostramos el ganador.
    }

    const hayEmpate = estadoTres.tablero.every(function (casilla) {
      return casilla !== "";
    });
    if (hayEmpate) {
      estadoTres.juegoTerminado = true;
      if (mensaje3Raya) mensaje3Raya.textContent = "Empate, intenta de nuevo.";
      return; // Salida: mensaje de empate.
    }

    // Cambiar turno si nadie ganó.
    estadoTres.jugador = estadoTres.jugador === "X" ? "O" : "X";
    if (mensaje3Raya) mensaje3Raya.textContent = "";
    actualizarVistaTres();
  }

  function inicializarJuegoTresEnRaya() {
    estadoTres.tablero = Array(9).fill("");
    estadoTres.jugador = "X";
    estadoTres.juegoTerminado = false;
    if (mensaje3Raya) mensaje3Raya.textContent = "";
    actualizarVistaTres();
  }

  casillas.forEach(function (casilla) {
    casilla.addEventListener("click", function () {
      const indice = Number(casilla.getAttribute("data-indice"));
      marcarCasilla(indice);
    });
  });

  if (botonReiniciarTres) {
    botonReiniciarTres.addEventListener("click", inicializarJuegoTresEnRaya);
  }
  // Inicio limpio del tablero al cargar.
  inicializarJuegoTresEnRaya();

  // --- Juego 2: Snake sencillo ---
  const tableroSnake = document.getElementById("tablero-snake");
  const botonSnake = document.getElementById("boton-snake");
  const botonReiniciarSnake = document.getElementById("reiniciar-snake");
  const puntajeSnake = document.getElementById("puntaje-snake");

  const snakeEstado = {
    filas: 10,
    columnas: 10,
    serpiente: [{ x: 5, y: 5 }],
    direccion: { x: 1, y: 0 },
    comida: { x: 2, y: 2 },
    intervalo: null,
    enMarcha: false,
    puntaje: 0,
  };

  function dibujarSnake() {
    if (!tableroSnake) return;
    const mapa = Array.from({ length: snakeEstado.filas * snakeEstado.columnas }, () => "vacio");

    // Marcar serpiente
    snakeEstado.serpiente.forEach(function (segmento) {
      const indice = segmento.y * snakeEstado.columnas + segmento.x;
      mapa[indice] = "serpiente";
    });

    // Marcar comida
    const indiceComida = snakeEstado.comida.y * snakeEstado.columnas + snakeEstado.comida.x;
    mapa[indiceComida] = "comida";

    // Construir HTML simple (entrada: mapa; proceso: recorrer; salida: celdas)
    const piezas = mapa.map(function (tipo) {
      const claseExtra = tipo === "serpiente" ? " serpiente" : tipo === "comida" ? " comida" : "";
      return `<div class="celda-snake${claseExtra}"></div>`;
    });
    tableroSnake.innerHTML = piezas.join("");
    if (puntajeSnake) {
      puntajeSnake.textContent = String(snakeEstado.puntaje);
    }
  }

  function posicionAleatoria() {
    return {
      x: Math.floor(Math.random() * snakeEstado.columnas),
      y: Math.floor(Math.random() * snakeEstado.filas),
    };
  }

  function generarComida() {
    let nueva = posicionAleatoria();
    // Evita colocar comida encima de la serpiente
    while (snakeEstado.serpiente.some(function (seg) { return seg.x === nueva.x && seg.y === nueva.y; })) {
      nueva = posicionAleatoria();
    }
    snakeEstado.comida = nueva;
  }

  function moverSerpiente() {
    // Entrada: dirección actual.
    const cabeza = snakeEstado.serpiente[0];
    const nuevaCabeza = {
      x: (cabeza.x + snakeEstado.direccion.x + snakeEstado.columnas) % snakeEstado.columnas,
      y: (cabeza.y + snakeEstado.direccion.y + snakeEstado.filas) % snakeEstado.filas,
    };

    // Proceso: actualizar posiciones
    snakeEstado.serpiente.unshift(nuevaCabeza);

    const come = nuevaCabeza.x === snakeEstado.comida.x && nuevaCabeza.y === snakeEstado.comida.y;
    if (come) {
      snakeEstado.puntaje += 1;
      generarComida();
    } else {
      snakeEstado.serpiente.pop(); // mover sin crecer
    }

    // Salida: redibujar tablero
    dibujarSnake();
  }

  function iniciarSnake() {
    if (snakeEstado.enMarcha) return;
    snakeEstado.enMarcha = true;
    snakeEstado.intervalo = setInterval(moverSerpiente, 400);
  }

  function pausarSnake() {
    snakeEstado.enMarcha = false;
    if (snakeEstado.intervalo) {
      clearInterval(snakeEstado.intervalo);
      snakeEstado.intervalo = null;
    }
  }

  function reiniciarSnake() {
    pausarSnake();
    snakeEstado.serpiente = [{ x: 5, y: 5 }];
    snakeEstado.direccion = { x: 1, y: 0 };
    snakeEstado.puntaje = 0;
    generarComida();
    dibujarSnake();
  }

  if (botonSnake) {
    botonSnake.addEventListener("click", function () {
      // Entrada: clic en iniciar/pausar.
      if (snakeEstado.enMarcha) {
        pausarSnake();
      } else {
        iniciarSnake();
      }
      // Salida: el juego empieza o se detiene.
    });
  }

  if (botonReiniciarSnake) {
    botonReiniciarSnake.addEventListener("click", reiniciarSnake);
  }

  // Controlar dirección con teclas de flecha
  document.addEventListener("keydown", function (evento) {
    // Entrada: tecla presionada
    if (evento.key === "ArrowUp" && snakeEstado.direccion.y !== 1) {
      snakeEstado.direccion = { x: 0, y: -1 };
    } else if (evento.key === "ArrowDown" && snakeEstado.direccion.y !== -1) {
      snakeEstado.direccion = { x: 0, y: 1 };
    } else if (evento.key === "ArrowLeft" && snakeEstado.direccion.x !== 1) {
      snakeEstado.direccion = { x: -1, y: 0 };
    } else if (evento.key === "ArrowRight" && snakeEstado.direccion.x !== -1) {
      snakeEstado.direccion = { x: 1, y: 0 };
    }
    // Proceso: actualizar dirección; salida: se reflejará en el movimiento próximo.
  });

  // Inicializamos juegos al cargar
  reiniciarSnake();
});
