// 1. VARIABLES Y ESTADO DEL CARRITO

let carrito = JSON.parse(localStorage.getItem('carritoBebes')) || [];
let productosGlobal = [];

// Elementos del DOM
const contenedorProductos = document.getElementById('contenedor-productos');
const contadorCarrito = document.getElementById('contador-carrito');
const modalCarrito = document.getElementById('modal-carrito');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const toastMensaje = document.getElementById('toast-mensaje');


// 2. FETCH API - OBTENER PRODUCTOS (Punto 7)

async function cargarProductos() {
    if (!contenedorProductos) return;

    try {
        // Usamos DummyJSON que es mucho más rápida y estable
        const respuesta = await fetch("https://dummyjson.com");
        if (!respuesta.ok) throw new Error("Error en la respuesta");
        
        const datos = await respuesta.json();

        productosGlobal = datos.products.map((item, index) => ({
            id: item.id,
            titulo: `Conjunto Suave Algodón #${index + 1}`,
            precio: Math.round(item.price * 500),
            imagen: item.thumbnail
        }));

        renderizarProductos(productosGlobal);
    } catch (error) {
        console.warn('Usando catálogo de respaldo:', error);
        // Respaldo por si falla internet o la API
        productosGlobal = [
            { id: 1, titulo: "Body Nube Pastel", precio: 12500, imagen: "https://acdn-us.mitiendanube.com/stores/001/258/727/products/img_20240923_181306311-451a57be0a99ee888917271865743020-480-0.webp" },
            { id: 2, titulo: "Enterito Orejitas", precio: 18900, imagen: "https://acdn-us.mitiendanube.com/stores/190/930/products/photo-output-2dfa6f544b6b9dff5317774945420490-1024-1024.webp" },
            { id: 3, titulo: "Set Medias Osito", precio: 6200, imagen: "https://acdn-us.mitiendanube.com/stores/002/800/839/products/popurrinche_medias_descubriendomispies_01-56fb8940d49e252d4817513130124713-1024-1024.webp" },
            { id: 4, titulo: "Babero Impermeable", precio: 4500, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEYb6yuC1kddA5dWItkYu6y9F4PWZxc7jow63YjyccYA&s" }
        ];
        renderizarProductos(productosGlobal);
    }
}

function renderizarProductos(productos) {
    contenedorProductos.innerHTML = '';

    productos.forEach(prod => {
        const card = document.createElement('article');
        card.classList.add('tarjeta-producto');

    
        const imagenSegura = prod.imagen || "https://placehold.co";

        card.innerHTML = `
            <img src="${imagenSegura}" alt="${prod.titulo}" onerror="this.src='https://placehold.co'">
            <h3>${prod.titulo}</h3>
            <p class="precio">$${prod.precio}</p>
            <button class="btn-comprar" onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
        `;
        contenedorProductos.appendChild(card);
    });
}


// 3. CARRITO DINÁMICO Y LOCALSTORAGE 

function agregarAlCarrito(idProducto) {
    const productoEncontrado = productosGlobal.find(p => p.id === idProducto);
    const itemEnCarrito = carrito.find(item => item.id === idProducto);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({ ...productoEncontrado, cantidad: 1 });
    }

    actualizarCarrito();
    mostrarToast(` "${productoEncontrado.titulo}" agregado al carrito`);
}

function cambiarCantidad(idProducto, delta) {
    const item = carrito.find(i => i.id === idProducto);
    if (!item) return;

    item.cantidad += delta;

    if (item.cantidad <= 0) {
        eliminarDelCarrito(idProducto);
    } else {
        actualizarCarrito();
    }
}

function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter(item => item.id !== idProducto);
    actualizarCarrito();
}

function actualizarCarrito() {
    // Guardar en localStorage
    localStorage.setItem('carritoBebes', JSON.stringify(carrito));

    // Actualiza contador en el header
    if (contadorCarrito) {
        const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contadorCarrito.textContent = totalUnidades;
    }

    // Renderiza la lista dentro del modal
    if (listaCarrito && totalCarrito) {
        listaCarrito.innerHTML = '';
        let sumaTotal = 0;

        if (carrito.length === 0) {
            listaCarrito.innerHTML = '<p>Tu carrito está vacío 🍼</p>';
        } else {
            carrito.forEach(item => {
                const subtotal = item.precio * item.cantidad;
                sumaTotal += subtotal;

                const div = document.createElement('div');
                div.classList.add('item-carrito');
                div.innerHTML = `
                    <div>
                        <strong>${item.titulo}</strong><br>
                        <span>$${item.precio} c/u</span>
                    </div>
                    <div class="controles-cantidad">
                        <button aria-label="Restar cantidad" onclick="cambiarCantidad(${item.id}, -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button aria-label="Sumar cantidad" onclick="cambiarCantidad(${item.id}, 1)">+</button>
                        <button aria-label="Eliminar producto" onclick="eliminarDelCarrito(${item.id})">🗑️</button>
                    </div>
                `;
                listaCarrito.appendChild(div);
            });
        }

        totalCarrito.textContent = sumaTotal.toFixed(2);
    }
}

function mostrarToast(mensaje) {
    if (!toastMensaje) return;
    toastMensaje.textContent = mensaje;
    toastMensaje.classList.remove('oculto');
    setTimeout(() => {
        toastMensaje.classList.add('oculto');
    }, 2500);
}

// Eventos de botones del Carrito
if (document.getElementById('btn-abrir-carrito')) {
    document.getElementById('btn-abrir-carrito').addEventListener('click', () => {
        modalCarrito.classList.remove('oculto');
        modalCarrito.setAttribute('aria-hidden', 'false');
    });

    document.getElementById('btn-cerrar-carrito').addEventListener('click', () => {
        modalCarrito.classList.add('oculto');
        modalCarrito.setAttribute('aria-hidden', 'true');
    });

    document.getElementById('btn-vaciar-carrito').addEventListener('click', () => {
        carrito = [];
        actualizarCarrito();
    });

    document.getElementById('btn-finalizar-compra').addEventListener('click', () => {
        if (carrito.length === 0) {
            mostrarToast('⚠️ Agrega productos antes de finalizar');
            return;
        }
        alert('¡Gracias por tu compra en Pequeños Pasos! 🎉 Tu pedido está en camino.');
        carrito = [];
        actualizarCarrito();
        modalCarrito.classList.add('oculto');
    });
}


// 4. VALIDACIÓN DE FORMULARIO (Punto 7)
// =====================================
const formularioContacto = document.getElementById('formulario-contacto');

if (formularioContacto) {
    formularioContacto.addEventListener('submit', function(evento) {
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        const errorBox = document.getElementById('error-formulario');

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre === '' || email === '' || mensaje === '') {
            evento.preventDefault();
            errorBox.textContent = '⚠️ Por favor, completa todos los campos obligatorios.';
            errorBox.classList.remove('oculto');
            return;
        }

        if (!regexEmail.test(email)) {
            evento.preventDefault();
            errorBox.textContent = '⚠️ Ingresa un correo electrónico válido.';
            errorBox.classList.remove('oculto');
            return;
        }

        errorBox.classList.add('oculto');
        // Si pasa la validación, el formulario se envía automáticamente a Formspree
    });
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    actualizarCarrito();
});


// 5. LÓGICA DEL CARRUSEL PRINCIPAL
// ================================
const slides = document.querySelectorAll('.slide');
const puntos = document.querySelectorAll('.punto');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

if (slides.length > 0) {
    let indiceActual = 0;
    let intervaloCarrusel;

    function mostrarSlide(indice) {
        // Control circular (si pasa el último vuelve al primero, y viceversa)
        if (indice >= slides.length) indiceActual = 0;
        else if (indice < 0) indiceActual = slides.length - 1;
        else indiceActual = indice;

        // Quitar clase activo de todos
        slides.forEach(slide => slide.classList.remove('activo'));
        puntos.forEach(punto => punto.classList.remove('activo'));

        // Activar el actual
        slides[indiceActual].classList.add('activo');
        puntos[indiceActual].classList.add('activo');
    }

    function iniciarAutoPlay() {
        intervaloCarrusel = setInterval(() => {
            mostrarSlide(indiceActual + 1);
        }, 5000); // Cambia cada 5 segundos
    }

    function reiniciarAutoPlay() {
        clearInterval(intervaloCarrusel);
        iniciarAutoPlay();
    }

    // Eventos de flechas
    btnNext.addEventListener('click', () => {
        mostrarSlide(indiceActual + 1);
        reiniciarAutoPlay();
    });

    btnPrev.addEventListener('click', () => {
        mostrarSlide(indiceActual - 1);
        reiniciarAutoPlay();
    });

    // Eventos de los puntos inferiores
    puntos.forEach(punto => {
        punto.addEventListener('click', () => {
            const nuevoIndice = Number(punto.getAttribute('data-indice'));
            mostrarSlide(nuevoIndice);
            reiniciarAutoPlay();
        });
    });

    iniciarAutoPlay();
}
