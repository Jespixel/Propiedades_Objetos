/*Ejercicio 4: Carrito de Compras con Descuentos (manejo de estados en un objeto 
usando métodos y condicionales (if/else). 
Tareas:
1. Crea un objeto Carrito usando una función constructora o clase que tenga:
•Una propiedad productos (array vacío).
•Una propiedad total (inicialmente 0).
2.Implementa estos métodos:
•agregarProducto(nombre, precio): Añade el producto al array y suma el precio al total.
•calcularDescuento():
•Si el total es mayor a $100, aplica un 10% de descuento y muestra.
•Si el total es mayor a $50 pero menor o igual a $100, aplica un 5% de descuento y muestra.
•Si no, mostrar total, sin descuento. */









// Constructor de Carrito


function Carrito() {
  this.productos = []; // lista vacía
  this.total = 0;      // total inicial
}

// Método para agregar productos


Carrito.prototype.agregarProducto = function(nombre, precio) {
  this.productos.push({ nombre: nombre, precio: precio });
  this.total += precio;
  console.log(`Producto agregado: ${nombre} ($${precio})`);
};

// Método para calcular descuento


Carrito.prototype.calcularDescuento = function() {
  if (this.total > 100) {
    let descuento = this.total * 0.10;
    let totalConDescuento = this.total - descuento;
    console.log(`Total: $${this.total} → Con 10% de descuento: $${totalConDescuento}`);
  } else if (this.total > 50 && this.total <= 100) {
    let descuento = this.total * 0.05;
    let totalConDescuento = this.total - descuento;
    console.log(`Total: $${this.total} → Con 5% de descuento: $${totalConDescuento}`);
  } else {
    console.log(`Total: $${this.total} (sin descuento)`);
  }
};

// Prueba   


const miCarrito = new Carrito();

miCarrito.agregarProducto("Zapatos", 40);
miCarrito.agregarProducto("Camisa", 30);
miCarrito.agregarProducto("Chaqueta", 60);

// Calculamos el descuento según el total
miCarrito.calcularDescuento();
