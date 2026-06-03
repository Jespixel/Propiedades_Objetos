//Ejercicio 2: Lista de Compras (Array + for)
//Gestionar una lista dinámica de productos.
//Tareas:
//1.Usa el constructor ListaCompras para crear una lista vacía (this.productos = []).
//2.Añade 3 productos con el método agregar().
//3.Implementa el método mostrar() que use un for para listar los productos numerados (ej: 
//"1. Manzanas").
//4.Muestra la lista completa en consola.



// Constructor de ListaCompras


function ListaCompras() {
  this.productos = []; // lista vacía
}

// Método para agregar productos


ListaCompras.prototype.agregar = function(producto) {
  this.productos.push(producto);
};

// Método para mostrar productos con for


ListaCompras.prototype.mostrar = function() {
  for (let i = 0; i < this.productos.length; i++) {
    console.log(`${i + 1}. ${this.productos[i]}`);
  }
};

// --- Prueba ---


const miLista = new ListaCompras();

// Agregamos 3 productos


miLista.agregar("Manzanas");
miLista.agregar("Leche");
miLista.agregar("Pan");

// Mostramos la lista completa



miLista.mostrar();
