(function() {
    // Estilos (se añaden los del header para que el componente sea autónomo si se desea)
    const style = document.createElement('style');
    style.textContent = `
        /* ===== ESTILOS DEL HEADER (integrados) ===== */
        .encabezado {
            background: #611232;
            width: 100%;
        }
        .contenedor_encabezado {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 20px;
            height: 90px;
        }
        .logo {
            max-width: 120px;
            height: 99px;
            display: flex;
            align-items: center;
        }
        .logo img {
            width: 100%;
            height: auto;
            object-fit: contain;
        }
        .titulo {
            flex-grow: 1;
            text-align: center;
        }
        .titulo h1 {
            color: white;
            font-size: 50px;
            line-height: 90px;
            margin: 0;
        }
        @media (max-width: 768px) {
            .contenedor_encabezado {
                flex-direction: column;
                height: auto;
                padding: 15px;
            }
            .logo {
                margin-bottom: 10px;
            }
            .titulo h1 {
                font-size: 30px;
                line-height: 1.2;
            }
        }

        /* ===== ESTILOS DEL MENÚ MEJORADOS CON ICONOS ===== */
        .nav-container {
            background: #a57f2c;
            width: 100%;
            display: flex;
            justify-content: flex-end;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .menu-toggle {
            display: none;
            background: transparent;
            border: none;
            color: white;
            font-size: 28px;
            padding: 8px 20px;
            cursor: pointer;
            transition: background 0.2s;
        }
        .menu-toggle:hover {
            background: #7e641e;
        }

        /* Menú de escritorio */
        .desktop-menu {
            display: flex;
            justify-content: space-evenly;
            list-style: none;
            padding: 0;
            margin: 0;
            background: #a57f2c;
            width: 100%;
        }
        .desktop-menu > li {
            position: relative;
        }
        .desktop-menu > li > a {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 15px 25px;
            color: white;
            text-decoration: none;
            font-weight: 600;
            font-size: 1.05rem;
            letter-spacing: 0.3px;
            transition: background 0.3s, color 0.3s;
            white-space: nowrap;
            position: relative;
        }
        /* Efecto de subrayado animado */
        .desktop-menu > li > a::after {
            content: '';
            position: absolute;
            bottom: 8px;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: white;
            transition: width 0.3s ease;
        }
        .desktop-menu > li > a:hover::after {
            width: 60%;
        }
        .desktop-menu > li > a:hover {
            background: #926e1a;
        }
        /* Iconos en el menú */
        .desktop-menu i {
            font-size: 1.1rem;
            color: rgba(255,255,255,0.9);
        }

        /* Indicador de submenú (flecha) */
        .dropdown > a {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        .dropdown > a .arrow-icon {
            font-family: 'Font Awesome 6 Free';
            font-weight: 900;
            content: '\\f078';
            font-size: 0.8rem;
            transition: transform 0.2s;
            margin-left: auto;
        }
        .dropdown:hover > a .arrow-icon {
            transform: rotate(180deg);
        }

        /* Submenú */
        .submenu {
            position: absolute;
            top: 100%;
            left: 0;
            background: #a57f2c;
            min-width: 220px;
            list-style: none;
            padding: 5px 0;
            margin: 0;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px);
            transition: all 0.3s;
            z-index: 1000;
            border-radius: 0 0 8px 8px;
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
        }
        .dropdown:hover .submenu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        .submenu li a {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 20px;
            color: white;
            text-decoration: none;
            transition: background 0.3s, padding-left 0.2s;
            font-weight: 400;
            font-size: 0.95rem;
            border-left: 3px solid transparent;
        }
        .submenu li a i {
            font-size: 0.9rem;
            width: 20px;
            text-align: center;
            color: rgba(255,255,255,0.8);
        }
        .submenu li a:hover {
            background: #7e641e;
            padding-left: 25px;
            border-left-color: white;
        }

        /* Overlay para móvil */
        .nav-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
            opacity: 0;
            transition: opacity 0.3s;
            pointer-events: none;
        }
        .nav-overlay.active {
            display: block;
            opacity: 1;
            pointer-events: auto;
        }

        /* Menú lateral para móvil */
        .mobile-menu {
            position: fixed;
            top: 0;
            right: -300px;
            width: 280px;
            height: 100%;
            background: #a57f2c;
            z-index: 1000;
            transition: right 0.3s ease-in-out;
            box-shadow: -5px 0 15px rgba(0,0,0,0.3);
            overflow-y: auto;
            display: none;
        }
        .mobile-menu.active {
            right: 0;
        }
        .mobile-menu .menu {
            flex-direction: column;
            width: 100%;
            background: transparent;
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .mobile-menu .menu > li > a {
            border-bottom: 1px solid rgba(255,255,255,0.2);
            padding: 15px 20px;
            color: white;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
        }
        .mobile-menu .menu > li > a i {
            width: 24px;
            font-size: 1.2rem;
            color: rgba(255,255,255,0.9);
        }
        .mobile-menu .menu > li > a:hover {
            background: #7e641e;
        }
        /* Flecha para submenús en móvil */
        .mobile-menu .dropdown > a::after {
            font-family: 'Font Awesome 6 Free';
            font-weight: 900;
            content: '\\f078';
            font-size: 0.9rem;
            transition: transform 0.2s;
            margin-left: auto;
        }
        .mobile-menu .dropdown.active > a::after {
            transform: rotate(180deg);
        }
        .mobile-menu .submenu {
            position: static;
            opacity: 1;
            visibility: visible;
            transform: none;
            display: none;
            background: #7e641e;
            transition: none;
            box-shadow: none;
            border-radius: 0;
        }
        .mobile-menu .dropdown.active > .submenu {
            display: block;
        }
        .mobile-menu .submenu li a {
            padding-left: 45px;
            gap: 10px;
        }
        .mobile-menu .submenu li a i {
            width: 20px;
        }
        .mobile-menu .submenu li a:hover {
            padding-left: 50px;
            background: #5e4b16;
        }
        .mobile-menu .menu-toggle-close {
            display: flex;
            justify-content: flex-end;
            padding: 10px;
            background: #7e641e;
        }
        .mobile-menu .close-btn {
            background: transparent;
            border: none;
            color: white;
            font-size: 30px;
            cursor: pointer;
            padding: 0 10px;
        }

        @media (max-width: 768px) {
            .desktop-menu {
                display: none;
            }
            .menu-toggle {
                display: block;
            }
            .mobile-menu {
                display: block;
            }
        }
    `;
    document.head.appendChild(style);

    // Asegurar que Font Awesome esté cargado (si no, lo añadimos)
    if (!document.querySelector('link[href*="font-awesome"]') && !document.querySelector('link[href*="fontawesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // HTML de los items del menú con iconos de Font Awesome
    const menuItemsHTML = `
        <li><a href="/index.html"><i class="fas fa-home"></i> Inicio</a></li>
        <li class="dropdown">
            <a href="#"><i class="fas fa-users"></i> Sobre Nosotros <span class="arrow-icon"></span></a>
            <ul class="submenu">
                <li><a href="/usuarios/visitante/sobreNosotros/conocenos/conocenos.html"><i class="fas fa-info-circle"></i> Conocenos</a></li>
                <li><a href="/usuarios/visitante/sobreNosotros/conactanos/conactanos.html"><i class="fas fa-envelope"></i> contátanos</a></li>
            </ul>
        </li>
        <li class="dropdown">
            <a href="/usuarios/visitante/deportivos/deportivos.html"><i class="fas fa-map-marker-alt"></i> Ubica tu deportivo <span class="arrow-icon"></span></a>
            <ul class="submenu">
                <li><a href="/usuarios/visitante/deportivos/zona-sur.html"><i class="fas fa-mountain"></i> Zona Sur</a></li>
                <li><a href="/usuarios/visitante/deportivos/zona-centro.html"><i class="fas fa-city"></i> Zona Centro</a></li>
                <li><a href="/usuarios/visitante/deportivos/zona-norte.html"><i class="fas fa-snowflake"></i> Zona Norte</a></li>
                <li><a href="/usuarios/visitante/deportivos/otras.html"><i class="fas fa-ellipsis-h"></i> Otras</a></li>
                <li><a href="/usuarios/visitante/deportivos/otras.html"><i class="fas fa-ellipsis-h"></i> Otras</a></li>
                <li><a href="/usuarios/visitante/deportivos/otras.html"><i class="fas fa-ellipsis-h"></i> Otras</a></li>
            </ul>
        </li>
        <li class="dropdown">
            <a href="/usuarios/visitante/disciplinas/disciplinas.html"><i class="fas fa-dumbbell"></i> Disciplinas <span class="arrow-icon"></span></a>
            <ul class="submenu">
                <li><a href="/usuarios/visitante/disciplinas/box.html"><i class="fas fa-fist-raised"></i> Box</a></li>
                <li><a href="/usuarios/visitante/disciplinas/natacion.html"><i class="fas fa-swimmer"></i> Natacion</a></li>
                <li><a href="/usuarios/visitante/disciplinas/gimnasio.html"><i class="fas fa-dumbbell"></i> Gimnasio</a></li>
                <li><a href="/usuarios/visitante/disciplinas/futbol.html"><i class="fas fa-futbol"></i> Futbol</a></li>
                <li><a href="/usuarios/visitante/disciplinas/basquet.html"><i class="fas fa-basketball-ball"></i> Basquet</a></li>
                <li><a href="/usuarios/visitante/disciplinas/zumba.html"><i class="fas fa-music"></i> Zumba</a></li>
            </ul>
        </li>
        <li class="dropdown">
            <a href="#"><i class="fas fa-calendar-alt"></i> Actividades <span class="arrow-icon"></span></a>
            <ul class="submenu">
                <li><a href="/usuarios/visitante/actividades/eventos/eventos.html"><i class="fas fa-calendar-check"></i> Eventos</a></li>
                <li><a href="/usuarios/visitante/actividades/caridad/caridad.html"><i class="fas fa-hand-holding-heart"></i> Caridad</a></li>
                <li><a href="/usuarios/visitante/actividades/idk/idk.html"><i class="fas fa-question"></i> idk</a></li>
            </ul>
        </li>
        <li class="dropdown">
            <a href="/usuarios/visitante/transparencia/transparencia.html"><i class="fas fa-file-contract"></i> Transparencia <span class="arrow-icon"></span></a>
            <ul class="submenu">
                <li><a href="/usuarios/visitante/transparencia/haz-tu-denuncia.html"><i class="fas fa-exclamation-triangle"></i> Haz tu denuncia</a></li>
                <li><a href="/usuarios/visitante/transparencia/pnt.html"><i class="fas fa-file-pdf"></i> PNT</a></li>
                <li><a href="/usuarios/visitante/transparencia/ipomex.html"><i class="fas fa-file-excel"></i> IPOMEX</a></li>
                <li><a href="/usuarios/visitante/transparencia/saimex.html"><i class="fas fa-file-signature"></i> SAIMEX</a></li>
                <li><a href="/usuarios/visitante/transparencia/sarcodem.html"><i class="fas fa-archive"></i> SARCOEM</a></li>
                <li><a href="/usuarios/visitante/transparencia/articulo-iv.html"><i class="fas fa-gavel"></i> Articulo IV</a></li>
                <li><a href="/usuarios/visitante/transparencia/articulo-v.html"><i class="fas fa-gavel"></i> Articulo V</a></li>
            </ul>
        </li>
        <!-- Nuevo ítem: Iniciar Sesión -->
        <li><a href="/usuarios/visitante/inicioDeSesion/inicioDeSesion.html"><i class="fas fa-sign-in-alt"></i> Iniciar Sesión</a></li>
    `;

    // HTML completo del componente (header + nav)
    const componentHTML = `
        <header class="encabezado">
            <div class="contenedor_encabezado">
                <div class="logo">
                    <img src="/Img/logo_neza.png" alt="Logo IMCUFIDENE">
                </div>
                <div class="titulo">
                    <h1>IMCUFIDENE</h1>
                </div>
            </div>
        </header>
        <div class="nav-container">
            <!-- Menú para escritorio -->
            <ul class="desktop-menu" id="desktopMenu">
                ${menuItemsHTML}
            </ul>
            <!-- Botón hamburguesa (se muestra solo en móvil) -->
            <button class="menu-toggle" id="menuToggle" aria-label="Menú">
                ☰
            </button>
        </div>
        <!-- Overlay y menú lateral para móvil -->
        <div class="nav-overlay" id="navOverlay"></div>
        <div class="mobile-menu" id="mobileMenu">
            <div class="menu-toggle-close">
                <button class="close-btn" id="menuClose">×</button>
            </div>
            <ul class="menu" id="mobileMenuList">
                ${menuItemsHTML}
            </ul>
        </div>
    `;

    // Función para inicializar comportamientos
    function initNav() {
        const mobileMenu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('navOverlay');
        const toggleBtn = document.getElementById('menuToggle');
        const closeBtn = document.getElementById('menuClose');

        if (!mobileMenu || !overlay || !toggleBtn || !closeBtn) return;

        function openMobileMenu() {
            mobileMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            mobileMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        toggleBtn.addEventListener('click', openMobileMenu);
        closeBtn.addEventListener('click', closeMobileMenu);
        overlay.addEventListener('click', closeMobileMenu);

        // Manejo de submenús en móvil
        const mobileMenuList = document.getElementById('mobileMenuList');
        if (mobileMenuList) {
            const dropdowns = mobileMenuList.querySelectorAll('.dropdown');
            dropdowns.forEach(dropdown => {
                const link = dropdown.querySelector('a');
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    dropdowns.forEach(d => {
                        if (d !== dropdown) d.classList.remove('active');
                    });
                    dropdown.classList.toggle('active');
                });
            });

            // Cerrar menú al hacer clic en enlaces sin submenú
            mobileMenuList.querySelectorAll('a').forEach(link => {
                if (!link.closest('.dropdown')) {
                    link.addEventListener('click', closeMobileMenu);
                }
            });
        }

        // Cerrar con tecla Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }

    // Insertar en el placeholder
    const placeholder = document.getElementById('nav-placeholder');
    if (placeholder) {
        placeholder.innerHTML = componentHTML;
        initNav();
    } else {
        const header = document.querySelector('header');
        if (header) {
            header.insertAdjacentHTML('afterend', componentHTML);
            initNav();
        } else {
            document.body.insertAdjacentHTML('afterbegin', componentHTML);
            initNav();
        }
    }
})();