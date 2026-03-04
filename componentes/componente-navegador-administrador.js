(function() {
    // Estilos del header y menú para admin
    const style = document.createElement('style');
    style.textContent = `
        /* ===== ESTILOS DEL HEADER ===== */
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
        .admin-badge {
            background: #a57f2c;
            color: white;
            padding: 8px 15px;
            border-radius: 30px;
            font-size: 0.9rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            border: 2px solid #DDC9A3;
        }
        .admin-badge i {
            font-size: 1rem;
        }
        .user-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .user-name {
            color: white;
            font-weight: 500;
            font-size: 1rem;
        }
        .logout-btn {
            background: transparent;
            border: 2px solid #a57f2c;
            color: white;
            padding: 8px 15px;
            border-radius: 30px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 600;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .logout-btn:hover {
            background: #a57f2c;
            color: #611232;
        }

        @media (max-width: 768px) {
            .contenedor_encabezado {
                flex-direction: column;
                height: auto;
                padding: 15px;
                gap: 10px;
            }
            .logo {
                margin-bottom: 5px;
            }
            .titulo h1 {
                font-size: 30px;
                line-height: 1.2;
            }
            .user-info {
                width: 100%;
                justify-content: center;
                flex-wrap: wrap;
            }
        }

        /* ===== ESTILOS DEL MENÚ ADMIN ===== */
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
            transition: background 0.3s;
            white-space: nowrap;
            position: relative;
        }
        /* Badge de notificaciones */
        .notification-badge {
            background: #dc3545;
            color: white;
            font-size: 0.7rem;
            padding: 2px 6px;
            border-radius: 10px;
            margin-left: 5px;
        }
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
            background: #7e641e;
        }
        .desktop-menu i {
            font-size: 1.1rem;
            color: rgba(255,255,255,0.9);
        }

        /* Indicador de submenú */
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
            min-width: 250px;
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

        /* Panel de administración en móvil */
        .mobile-admin-section {
            background: #611232;
            padding: 20px;
            color: white;
        }
        .mobile-admin-info {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
        }
        .mobile-admin-info i {
            font-size: 2rem;
            color: #a57f2c;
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

    // Asegurar Font Awesome
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
        document.head.appendChild(faLink);
    }

    // HTML del menú administrador
    const menuItemsHTML = `
        <li>
            <a href="/admin/dashboard.html">
                <i class="fas fa-tachometer-alt"></i> Dashboard
            </a>
        </li>
        
        <li class="dropdown">
            <a href="#">
                <i class="fas fa-users-cog"></i> Usuarios <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/usuarios/lista.html"><i class="fas fa-list"></i> Lista de usuarios</a></li>
                <li><a href="/admin/usuarios/nuevo.html"><i class="fas fa-user-plus"></i> Nuevo usuario</a></li>
                <li><a href="/admin/usuarios/roles.html"><i class="fas fa-user-tag"></i> Roles y permisos</a></li>
                <li><a href="/admin/usuarios/actividad.html"><i class="fas fa-chart-line"></i> Actividad</a></li>
            </ul>
        </li>

        <li class="dropdown">
            <a href="#">
                <i class="fas fa-dumbbell"></i> Disciplinas <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/disciplinas/lista.html"><i class="fas fa-list"></i> Lista de disciplinas</a></li>
                <li><a href="/admin/disciplinas/nueva.html"><i class="fas fa-plus-circle"></i> Nueva disciplina</a></li>
                <li><a href="/admin/disciplinas/horarios.html"><i class="fas fa-clock"></i> Horarios</a></li>
                <li><a href="/admin/disciplinas/instructores.html"><i class="fas fa-chalkboard-teacher"></i> Instructores</a></li>
            </ul>
        </li>

        <li class="dropdown">
            <a href="#">
                <i class="fas fa-calendar-alt"></i> Eventos <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/eventos/lista.html"><i class="fas fa-list"></i> Todos los eventos</a></li>
                <li><a href="/admin/eventos/nuevo.html"><i class="fas fa-plus-circle"></i> Nuevo evento</a></li>
                <li><a href="/admin/eventos/calendario.html"><i class="fas fa-calendar-check"></i> Calendario</a></li>
                <li><a href="/admin/eventos/inscripciones.html"><i class="fas fa-clipboard-list"></i> Inscripciones</a></li>
            </ul>
        </li>

        <li class="dropdown">
            <a href="/usuarios/visitante/transparencia/transparencia.html">
                <i class="fas fa-file-alt"></i> Transparencia <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/transparencia/documentos.html"><i class="fas fa-file-pdf"></i> Documentos</a></li>
                <li><a href="/admin/transparencia/denuncias.html"><i class="fas fa-exclamation-triangle"></i> Denuncias <span class="notification-badge">3</span></a></li>
                <li><a href="/admin/transparencia/informes.html"><i class="fas fa-chart-bar"></i> Informes</a></li>
                <li><a href="/admin/transparencia/estadisticas.html"><i class="fas fa-chart-pie"></i> Estadísticas</a></li>
            </ul>
        </li>

        <li class="dropdown">
            <a href="#">
                <i class="fas fa-map-marker-alt"></i> Deportivos <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/deportivos/lista.html"><i class="fas fa-list"></i> Lista de deportivos</a></li>
                <li><a href="/admin/deportivos/nuevo.html"><i class="fas fa-plus-circle"></i> Nuevo deportivo</a></li>
                <li><a href="/admin/deportivos/mantenimiento.html"><i class="fas fa-tools"></i> Mantenimiento</a></li>
                <li><a href="/admin/deportivos/ocupacion.html"><i class="fas fa-chart-line"></i> Ocupación</a></li>
            </ul>
        </li>

        <li class="dropdown">
            <a href="#">
                <i class="fas fa-cog"></i> Configuración <span class="arrow-icon"></span>
            </a>
            <ul class="submenu">
                <li><a href="/admin/configuracion/sitio.html"><i class="fas fa-globe"></i> Configuración del sitio</a></li>
                <li><a href="/admin/configuracion/roles.html"><i class="fas fa-user-shield"></i> Roles de admin</a></li>
                <li><a href="/admin/configuracion/seguridad.html"><i class="fas fa-shield-alt"></i> Seguridad</a></li>
                <li><a href="/admin/configuracion/backup.html"><i class="fas fa-database"></i> Respaldos</a></li>
                <li><a href="/admin/configuracion/logs.html"><i class="fas fa-history"></i> Logs del sistema</a></li>
            </ul>
        </li>
    `;

    // Obtener datos del usuario (puedes obtenerlos de localStorage/sessionStorage)
    const userData = JSON.parse(localStorage.getItem('adminUser') || '{}');
    const nombreAdmin = userData.nombre || 'Administrador';
    const emailAdmin = userData.email || 'admin@imcufidene.com';

    // HTML completo del componente admin
    const componentHTML = `
        <header class="encabezado">
            <div class="contenedor_encabezado">
                <div class="logo">
                    <img src="/Img/logo_neza.png" alt="Logo IMCUFIDENE">
                </div>
                <div class="titulo">
                    <h1>IMCUFIDENE · ADMIN</h1>
                </div>
                <div class="user-info">
                    <span class="admin-badge">
                        <i class="fas fa-crown"></i> Admin
                    </span>
                    <span class="user-name">
                        <i class="fas fa-user-circle"></i> ${nombreAdmin}
                    </span>
                    <button class="logout-btn" onclick="cerrarSesion()">
                        <i class="fas fa-sign-out-alt"></i> Salir
                    </button>
                </div>
            </div>
        </header>
        
        <div class="nav-container">
            <ul class="desktop-menu" id="desktopMenu">
                ${menuItemsHTML}
            </ul>
            <button class="menu-toggle" id="menuToggle" aria-label="Menú">
                ☰
            </button>
        </div>

        <div class="nav-overlay" id="navOverlay"></div>
        
        <div class="mobile-menu" id="mobileMenu">
            <div class="menu-toggle-close">
                <button class="close-btn" id="menuClose">×</button>
            </div>
            
            <div class="mobile-admin-section">
                <div class="mobile-admin-info">
                    <i class="fas fa-user-shield"></i>
                    <div>
                        <strong>${nombreAdmin}</strong><br>
                        <small>${emailAdmin}</small>
                    </div>
                </div>
                <button class="logout-btn" style="width:100%;" onclick="cerrarSesion()">
                    <i class="fas fa-sign-out-alt"></i> Cerrar sesión
                </button>
            </div>
            
            <ul class="menu" id="mobileMenuList">
                ${menuItemsHTML}
            </ul>
        </div>
    `;

    // Función para cerrar sesión
    window.cerrarSesion = function() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            localStorage.removeItem('adminUser');
            sessionStorage.removeItem('adminUser');
            
            // Redirigir al login
            window.location.href = '/usuarios/visitante/inicioDeSesion/inicioDeSesion.html';
        }
    };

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
    const placeholder = document.getElementById('nav-admin-placeholder');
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