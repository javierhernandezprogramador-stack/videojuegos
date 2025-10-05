document.addEventListener('DOMContentLoaded', function () {
    const halo = document.querySelector('#halo');
    const need = document.querySelector('#need');
    const angry = document.querySelector('#angry');
    const bross = document.querySelector('#bross');

    halo.addEventListener('click', () => obtenerImagen(halo));
    need.addEventListener('click', () => obtenerImagen(need));
    angry.addEventListener('click', () => obtenerImagen(angry));
    bross.addEventListener('click', () => obtenerImagen(bross));

    galeria();
    navegacion();
    resaltarEnlace();
});

function obtenerImagen(data) {
    const imagen = document.createElement('IMG');
    imagen.src = data.src;
    imagen.alt = data.alt;

    mostrarImagen(imagen);
}

function galeria() {
    //declaracion de variables
    let contenidoConsola = document.querySelector('.consolas .consolas__contenido');
    const CANTIDAD_IMAGENES = 12;

    for (let i = 1; i <= CANTIDAD_IMAGENES; i++) {
        let imagen = document.createElement('IMG');
        let contenedorImagen = document.createElement('DIV');

        contenedorImagen.classList.add('imagen_contenido');

        imagen.src = `src/img/pictures/${i}.jpg`;
        imagen.alt = "Imagen de galeria";

        contenedorImagen.onclick = function () {
            ObterImagenParamentro(i);
        }

        //Agregar elementos
        contenedorImagen.appendChild(imagen);
        contenidoConsola.appendChild(contenedorImagen);
    }

}

function ObterImagenParamentro(i) {
    let imagen = document.createElement('IMG');

    imagen.src = `src/img/pictures/${i}.jpg`;
    imagen.alt = "Imagen consola";

    mostrarImagen(imagen);
}

function mostrarImagen(imagen) {
    let modal = document.createElement('DIV');
    let body = document.querySelector('body');

    body.classList.add('overflow-hidden');

    modal.classList.add('modal');
    modal.onclick = cerrarModal;

    modal.appendChild(imagen);
    body.appendChild(modal);
}

function cerrarModal() {
    let modal = document.querySelector('.modal');
    let body = document.querySelector('body');

    modal.classList.add('animacion');

    setTimeout(() => {
        modal?.remove(); //si existe modal que lo elimine
        body.classList.remove('overflow-hidden');
    }, 500);
}

function navegacion() {
    const header = document.querySelector('.header');
    const clasicos = document.querySelector('.clasicos');

    window.addEventListener('scroll', () => {
        if(clasicos.getBoundingClientRect().bottom < 1750) {
            header.classList.add('fixed');
        }else {
            header.classList.remove('fixed');
        }
    });
}

function resaltarEnlace() {
    window.addEventListener('scroll', () => {
        const secciones = document.querySelectorAll('.seccion');
        const navLinks = document.querySelectorAll('.navegacion_principal a');
        
        console.log(secciones);
        console.log(navLinks);
    });
}