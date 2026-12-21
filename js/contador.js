// Fecha de activación: 7 de enero de 2027 a las 18:29:50. Posterior a esa fecha hay cuenta de 10 segundos atras siempre
// (hora local del dispositivo).
const fechaObjetivo = new Date(2027, 0, 7, 18, 29, 50);

const ids = {
  dias: document.getElementById("dias"),
  horas: document.getElementById("horas"),
  minutos: document.getElementById("minutos"),
  segundos: document.getElementById("segundos")
};

const contador = document.getElementById("contador");
const boton = document.getElementById("botonContinuar");
const descripcion = document.getElementById("descripcion");

let cuentaExtraIniciada = false;
let cuentaExtraFinalizada = false;
let intervaloExtra = null;

function mostrarBoton() {
  // Ocultamos el contador después de su animación.
  contador.style.display = "none";

  // Cambiamos el mensaje con una transición.
  descripcion.classList.add("texto-desaparecer");

  setTimeout(() => {
    descripcion.textContent =
      "La espera ha terminado. ¿Preparada para descubrir lo que te espera?";

    descripcion.classList.remove("texto-desaparecer");
    descripcion.classList.add("texto-aparecer");

    // Mostramos el botón progresivamente.
    boton.style.display = "inline-block";

    requestAnimationFrame(() => {
      boton.classList.add("boton-visible");
    });

    cuentaExtraFinalizada = true;
  }, 500);
}

function finalizarCuentaExtra() {
  clearInterval(intervaloExtra);

  // Animación de salida del contador.
  contador.classList.add("contador-desaparecer");
 const titulo = document.querySelector(".message"); 
 titulo.textContent = "LA CUENTA ATRÁS HA CONCLUIDO";
  setTimeout(() => {
    mostrarBoton();
	
  }, 300);
}

function iniciarCuentaExtra() {
  if (cuentaExtraIniciada) return;

  cuentaExtraIniciada = true;

  contador.style.display = "grid";
  boton.style.display = "none";

  descripcion.textContent =
    "¡Ha llegado el momento! La sorpresa estará lista en unos segundos.";

  let segundosRestantes = 10;

  function actualizarCuentaExtra() {
    ids.dias.textContent = "000";
    ids.horas.textContent = "00";
    ids.minutos.textContent = "00";
    ids.segundos.textContent =
      String(segundosRestantes).padStart(2, "0");

    if (segundosRestantes <= 0) {
      finalizarCuentaExtra();
      return;
    }

    segundosRestantes--;
  }

  actualizarCuentaExtra();

  intervaloExtra = setInterval(actualizarCuentaExtra, 1000);
}

function actualizarContador() {
  if (cuentaExtraIniciada || cuentaExtraFinalizada) return;

  const diferencia = fechaObjetivo.getTime() - Date.now();

  if (diferencia <= 0) {
    iniciarCuentaExtra();
    return;
  }

  const total = Math.floor(diferencia / 1000);

  ids.dias.textContent =
    String(Math.floor(total / 86400)).padStart(3, "0");

  ids.horas.textContent =
    String(Math.floor((total % 86400) / 3600)).padStart(2, "0");

  ids.minutos.textContent =
    String(Math.floor((total % 3600) / 60)).padStart(2, "0");

  ids.segundos.textContent =
    String(total % 60).padStart(2, "0");
}

boton.addEventListener("click", () => {
  window.location.href = "preparate.html";
});

actualizarContador();

setInterval(actualizarContador, 1000);