/*
// Constructor de Reproductor
function Reproductor() {
  this.estado = "detenido"; // estado inicial
}

// Método play
Reproductor.prototype.play = function() {
  if (this.estado === "detenido" || this.estado === "pausado") {
    this.estado = "reproduciendo";
    console.log("Reproduciendo música...");
  } else {
    console.log("Ya se está reproduciendo música.");
  }
};

// Método pausar
Reproductor.prototype.pausar = function() {
  if (this.estado === "reproduciendo") {
    this.estado = "pausado";
    console.log("Música pausada.");
  } else {
    console.log("No hay música reproduciéndose.");
  }
};

// Método detener
Reproductor.prototype.detener = function() {
  this.estado = "detenido";
  console.log("Música detenida.");
};

// --- Prueba ---
const miReproductor = new Reproductor();

miReproductor.play();     // Reproduciendo música...
miReproductor.play();     // Ya se está reproduciendo música.
miReproductor.pausar();   // Música pausada.
miReproductor.pausar();   // No hay música reproduciéndose.
miReproductor.detener();  // Música detenida.


*/


// Constructor de Reproductor
function Reproductor() {
  this.estado = "detenido"; // estado inicial
}

// Método play
Reproductor.prototype.play = function() {
  if (this.estado === "detenido" || this.estado === "pausado") {
    this.estado = "reproduciendo";
    console.log("Reproduciendo música...");
  } else {
    console.log("Ya se está reproduciendo música.");
  }
};

// Método pausar
Reproductor.prototype.pausar = function() {
  if (this.estado === "reproduciendo") {
    this.estado = "pausado";
    console.log("Música pausada.");
  } else {
    console.log("No hay música reproduciéndose.");
  }
};

// Método detener
Reproductor.prototype.detener = function() {
  this.estado = "detenido";
  console.log("Música detenida.");
};

// --- Prueba ---
const miReproductor = new Reproductor();

miReproductor.play();     // Reproduciendo música...
miReproductor.play();     // Ya se está reproduciendo música.
miReproductor.pausar();   // Música pausada.
miReproductor.pausar();   // No hay música reproduciéndose.
miReproductor.detener();  // Música detenida.
