document.addEventListener("DOMContentLoaded", function() {

    // ==================== BOTÓN DE CONTACTO (index.html) ====================
    const boton = document.getElementById("btn-contacto");
    if (boton) {
        boton.addEventListener("click", function() {
            alert("¡Gracias por contactarnos! La Municipalidad de Huanchaquito te responderá pronto.");
            boton.textContent = "¡Mensaje enviado!";
            boton.disabled = true;
        });
    }

    // ==================== CARRUSEL PRINCIPAL (bloque 1) ====================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevArrow = document.querySelector('.slider-arrow-left');
    const nextArrow = document.querySelector('.slider-arrow-right');
    let currentSlide = 0;
    const intervalTime = 6000;
    let autoSlide;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        const slideText = slides[index].querySelector('.slide-text');
        if (slideText) {
            slideText.style.animation = 'none';
            setTimeout(() => { slideText.style.animation = 'fadeInUp 0.8s ease-out'; }, 10);
        }
    }

    function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }
    function prevSlide() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; showSlide(currentSlide); }
    function startAutoSlide() { autoSlide = setInterval(nextSlide, intervalTime); }
    function stopAutoSlide() { clearInterval(autoSlide); }

    if (slides.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => { stopAutoSlide(); currentSlide = index; showSlide(currentSlide); startAutoSlide(); });
        });
        if (prevArrow) { prevArrow.addEventListener('click', () => { stopAutoSlide(); prevSlide(); startAutoSlide(); }); }
        if (nextArrow) { nextArrow.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); }); }
        showSlide(currentSlide);
        startAutoSlide();
    }

    // ==================== MINI CARRUSEL (bloque 2) ====================
    const miniSlides = document.querySelectorAll('.mini-slide');
    const miniDots = document.querySelectorAll('.mini-dot');
    let currentMiniSlide = 0;
    const miniIntervalTime = 4000;
    let miniAutoSlide;

    function showMiniSlide(index) {
        miniSlides.forEach(slide => slide.classList.remove('active'));
        miniDots.forEach(dot => dot.classList.remove('active'));
        miniSlides[index].classList.add('active');
        miniDots[index].classList.add('active');
    }

    function nextMiniSlide() { currentMiniSlide = (currentMiniSlide + 1) % miniSlides.length; showMiniSlide(currentMiniSlide); }
    function startMiniAutoSlide() { miniAutoSlide = setInterval(nextMiniSlide, miniIntervalTime); }
    function stopMiniAutoSlide() { clearInterval(miniAutoSlide); }

    if (miniSlides.length > 0) {
        miniDots.forEach((dot, index) => {
            dot.addEventListener('click', () => { stopMiniAutoSlide(); currentMiniSlide = index; showMiniSlide(currentMiniSlide); startMiniAutoSlide(); });
        });
        showMiniSlide(currentMiniSlide);
        startMiniAutoSlide();
    }

    // ==================== FORMULARIO DE CONTACTO (bloque 7) ====================
    const formulario = document.getElementById('form-contacto');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const asunto = document.getElementById('asunto')?.value || '';
            const mensaje = document.getElementById('mensaje')?.value || '';
            if (nombre && email && asunto && mensaje) {
                alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado correctamente.\n\nTe responderemos a ${email} lo más pronto posible.`);
                formulario.reset();
            } else {
                alert('Por favor, completa todos los campos obligatorios (*)');
            }
        });
    }

    // ==================== FILTRO DE NOTICIAS ====================
    const botonesFiltro = document.querySelectorAll('.filtro-btn');
    const noticias = document.querySelectorAll('.noticia-card');
    if (botonesFiltro.length > 0) {
        botonesFiltro.forEach(boton => {
            boton.addEventListener('click', function() {
                botonesFiltro.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const filtro = this.getAttribute('data-filtro');
                noticias.forEach(noticia => {
                    const categoria = noticia.getAttribute('data-categoria');
                    if (filtro === 'todas' || categoria === filtro) {
                        noticia.style.display = 'flex';
                    } else {
                        noticia.style.display = 'none';
                    }
                });
            });
        });
    }

    // ==================== BUSCADOR DE SERVICIOS (TUPA) ====================
    const buscador = document.getElementById('buscador');
    const items = document.querySelectorAll('.servicio-item');
    const categorias = document.querySelectorAll('.categoria-card');
    const contador = document.getElementById('resultados-contador');

    if (buscador) {
        function filtrarServicios() {
            const termino = buscador.value.toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .trim();

            let resultados = 0;

            items.forEach(item => {
                const nombreElement = item.querySelector('.servicio-nombre');
                const nombre = nombreElement ? nombreElement.innerText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : '';
                if (termino === '' || nombre.includes(termino)) {
                    item.style.display = '';
                    resultados++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Mostrar/ocultar categorías según si tienen resultados visibles
            categorias.forEach(categoria => {
                const itemsVisibles = categoria.querySelectorAll('.servicio-item');
                let tieneVisibles = false;
                itemsVisibles.forEach(item => { if (item.style.display !== 'none') tieneVisibles = true; });
                categoria.style.display = tieneVisibles ? '' : 'none';
            });

            if (contador) {
                contador.textContent = resultados > 0 ? `🔍 ${resultados} servicio(s) encontrado(s)` : '🔍 No se encontraron servicios';
            }
        }
        buscador.addEventListener('input', filtrarServicios);
    }

    // ==================== BOTONES "VER REQUISITOS" (SERVICIOS) ====================
    const botonesRequisitos = document.querySelectorAll('.btn-requisitos');
    botonesRequisitos.forEach(boton => {
        boton.addEventListener('click', function() {
            const requisitosDiv = this.nextElementSibling;
            if (requisitosDiv && requisitosDiv.classList.contains('requisitos-ocultos')) {
                requisitosDiv.classList.toggle('mostrar');
                this.innerHTML = requisitosDiv.classList.contains('mostrar') ? '📋 Ocultar requisitos' : '📋 Ver requisitos';
            }
        });
    });

});