(function() {
    // Estilos para el footer de administrador
    const style = document.createElement('style');
    style.textContent = `
        .footer-admin {
            width: 100%;
            font-family: 'Arial', 'Helvetica', sans-serif;
            color: white;
            margin-top: auto;
            box-shadow: 0 -5px 15px rgba(0,0,0,0.1);
        }

        /* ===== SECCIÓN SUPERIOR ===== */
        .footer-top {
            background-color: #601633; /* vino institucional */
            padding: 30px 40px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            align-items: start;
            border-bottom: 3px solid #a57f2c; /* dorado */
        }

        .footer-section {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .footer-section h4 {
            margin: 0 0 10px 0;
            font-size: 1.2rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            border-left: 4px solid #a57f2c;
            padding-left: 10px;
            color: white;
        }

        .footer-section h4 i {
            margin-right: 8px;
            color: #a57f2c;
        }

        /* Enlaces administrativos */
        .admin-links {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .admin-links a {
            color: rgba(255,255,255,0.9);
            text-decoration: none;
            font-size: 0.95rem;
            padding: 8px 12px;
            border-radius: 8px;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(0, 0, 0, 0.15);
            border: 1px solid rgba(255,255,255,0.05);
        }

        .admin-links a i {
            width: 20px;
            color: #a57f2c;
            font-size: 1rem;
        }

        .admin-links a:hover {
            background: rgba(165, 127, 44, 0.2);
            border-color: #a57f2c;
            transform: translateX(5px);
            color: white;
        }

        /* Información del sistema */
        .sistema-info {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 12px;
            padding: 15px;
            border: 1px solid rgba(165, 127, 44, 0.3);
        }

        .sistema-info p {
            margin: 8px 0;
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .sistema-info i {
            color: #a57f2c;
            width: 20px;
        }

        .version-badge {
            background: #a57f2c;
            color: #601633;
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            display: inline-block;
            margin-left: 8px;
        }

        /* Estadísticas rápidas */
        .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 5px;
        }

        .stat-item {
            background: rgba(0, 0, 0, 0.15);
            border-radius: 10px;
            padding: 12px;
            text-align: center;
            border: 1px solid rgba(255,255,255,0.05);
            transition: all 0.2s;
        }

        .stat-item:hover {
            background: rgba(165, 127, 44, 0.15);
            border-color: #a57f2c;
            transform: translateY(-2px);
        }

        .stat-number {
            display: block;
            font-size: 1.4rem;
            font-weight: 700;
            color: #a57f2c;
            line-height: 1.2;
        }

        .stat-label {
            display: block;
            font-size: 0.75rem;
            opacity: 0.8;
            text-transform: uppercase;
        }

        /* Accesos rápidos */
        .quick-actions {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .quick-action-btn {
            background: rgba(165, 127, 44, 0.15);
            border: 1px solid #a57f2c;
            color: white;
            padding: 12px 15px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 0.95rem;
            font-weight: 500;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 12px;
            width: 100%;
        }

        .quick-action-btn i {
            font-size: 1.1rem;
            color: #a57f2c;
        }

        .quick-action-btn:hover {
            background: #a57f2c;
            transform: translateY(-2px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .quick-action-btn:hover i {
            color: #601633;
        }

        /* Estado del servidor */
        .server-status {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 10px;
            padding: 10px;
            background: rgba(0, 0, 0, 0.2);
            border-radius: 30px;
        }

        .status-indicator {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #2ecc71;
            box-shadow: 0 0 10px #2ecc71;
            animation: pulse 2s infinite;
        }

        .status-indicator.warning {
            background: #f39c12;
            box-shadow: 0 0 10px #f39c12;
        }

        .status-indicator.error {
            background: #e74c3c;
            box-shadow: 0 0 10px #e74c3c;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.1); }
        }

        .server-info {
            flex: 1;
            font-size: 0.85rem;
        }

        .server-info span {
            display: block;
            color: #a57f2c;
            font-weight: 600;
        }

        /* ===== SECCIÓN MEDIA (SOLO ADMIN) ===== */
        .footer-middle {
            background: #4a1028; /* vino más oscuro */
            padding: 20px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
            border-bottom: 1px solid #a57f2c;
        }

        .admin-breadcrumb {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }

        .breadcrumb-item {
            color: rgba(255,255,255,0.7);
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .breadcrumb-item i {
            color: #a57f2c;
            font-size: 0.8rem;
        }

        .breadcrumb-item.active {
            color: white;
            font-weight: 600;
        }

        .admin-actions {
            display: flex;
            gap: 15px;
        }

        .admin-action-btn {
            background: transparent;
            border: none;
            color: rgba(255,255,255,0.7);
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 5px 10px;
            border-radius: 20px;
        }

        .admin-action-btn:hover {
            color: white;
            background: rgba(165, 127, 44, 0.2);
        }

        /* ===== SECCIÓN INFERIOR ===== */
        .footer-bottom {
            background-color: black;
            padding: 15px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
            font-size: 0.9rem;
            border-top: 1px solid #a57f2c;
        }

        .copyright {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }

        .copyright i {
            color: #a57f2c;
        }

        .admin-badge {
            background: #a57f2c;
            color: #601633;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .footer-links {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }

        .footer-links a {
            color: rgba(255,255,255,0.7);
            text-decoration: none;
            font-size: 0.85rem;
            transition: color 0.2s;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .footer-links a:hover {
            color: #a57f2c;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 992px) {
            .footer-top {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .footer-middle {
                flex-direction: column;
                align-items: flex-start;
            }
            
            .admin-breadcrumb {
                width: 100%;
            }
        }

        @media (max-width: 768px) {
            .footer-top {
                grid-template-columns: 1fr 1fr;
                padding: 25px 20px;
                gap: 25px;
            }

            .footer-section {
                text-align: center;
            }

            .footer-section h4 {
                border-left: none;
                border-bottom: 2px solid #a57f2c;
                padding-left: 0;
                padding-bottom: 5px;
                display: inline-block;
            }

            .admin-links a {
                justify-content: center;
            }

            .stats-grid {
                max-width: 300px;
                margin: 0 auto;
            }

            .footer-bottom {
                flex-direction: column;
                text-align: center;
            }

            .footer-links {
                justify-content: center;
            }
        }

        @media (max-width: 576px) {
            .footer-top {
                grid-template-columns: 1fr;
            }

            .footer-middle {
                padding: 20px;
            }

            .admin-actions {
                width: 100%;
                justify-content: space-around;
            }

            .footer-bottom {
                padding: 15px 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // Obtener datos del sistema
    const fechaActual = new Date();
    const añoActual = fechaActual.getFullYear();
    const versionSistema = 'v2.5.0';
    const entorno = 'Producción'; // o 'Desarrollo' / 'Testing'

    // Estadísticas de ejemplo (pueden venir de Firebase)
    const stats = {
        usuariosHoy: 47,
        visitasMes: 2845,
        pendientes: 12,
        rendimiento: '98%'
    };

    // HTML del footer administrativo
    const footerAdminHTML = `
        <footer class="footer-admin">
            <!-- SECCIÓN SUPERIOR - ENLACES ADMINISTRATIVOS -->
            <div class="footer-top">
                <!-- Gestión del sistema -->
                <div class="footer-section">
                    <h4><i class="fas fa-cog"></i> Gestión</h4>
                    <div class="admin-links">
                        <a href="/admin/usuarios/lista.html">
                            <i class="fas fa-users-cog"></i> Administrar usuarios
                        </a>
                        <a href="/admin/disciplinas/lista.html">
                            <i class="fas fa-dumbbell"></i> Disciplinas
                        </a>
                        <a href="/admin/eventos/lista.html">
                            <i class="fas fa-calendar-alt"></i> Eventos
                        </a>
                        <a href="/admin/deportivos/lista.html">
                            <i class="fas fa-map-marker-alt"></i> Deportivos
                        </a>
                        <a href="/admin/transparencia/documentos.html">
                            <i class="fas fa-file-alt"></i> Transparencia
                        </a>
                    </div>
                </div>

                <!-- Estadísticas rápidas -->
                <div class="footer-section">
                    <h4><i class="fas fa-chart-line"></i> Estadísticas</h4>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-number">${stats.usuariosHoy}</span>
                            <span class="stat-label">Usuarios hoy</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">${stats.visitasMes}</span>
                            <span class="stat-label">Visitas/mes</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">${stats.pendientes}</span>
                            <span class="stat-label">Pendientes</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">${stats.rendimiento}</span>
                            <span class="stat-label">Rendimiento</span>
                        </div>
                    </div>
                    <div class="server-status">
                        <div class="status-indicator"></div>
                        <div class="server-info">
                            <span>Servidor activo</span>
                            Tiempo real: 99.9% uptime
                        </div>
                    </div>
                </div>

                <!-- Acciones rápidas -->
                <div class="footer-section">
                    <h4><i class="fas fa-bolt"></i> Acciones rápidas</h4>
                    <div class="quick-actions">
                        <button class="quick-action-btn" onclick="window.location.href='/admin/usuarios/nuevo.html'">
                            <i class="fas fa-user-plus"></i>
                            Nuevo usuario
                        </button>
                        <button class="quick-action-btn" onclick="window.location.href='/admin/eventos/nuevo.html'">
                            <i class="fas fa-calendar-plus"></i>
                            Crear evento
                        </button>
                        <button class="quick-action-btn" onclick="window.location.href='/admin/reportes/generar.html'">
                            <i class="fas fa-file-pdf"></i>
                            Generar reporte
                        </button>
                        <button class="quick-action-btn" onclick="realizarBackup()">
                            <i class="fas fa-database"></i>
                            Backup ahora
                        </button>
                    </div>
                </div>

                <!-- Información del sistema -->
                <div class="footer-section">
                    <h4><i class="fas fa-info-circle"></i> Sistema</h4>
                    <div class="sistema-info">
                        <p>
                            <i class="fas fa-code-branch"></i>
                            Versión: <strong>${versionSistema}</strong>
                            <span class="version-badge">${entorno}</span>
                        </p>
                        <p>
                            <i class="fas fa-database"></i>
                            Base de datos: <strong>Firebase</strong>
                        </p>
                        <p>
                            <i class="fas fa-cloud"></i>
                            Último backup: <strong>${fechaActual.toLocaleDateString()}</strong>
                        </p>
                        <p>
                            <i class="fas fa-user-shield"></i>
                            Admin: <strong id="adminName">Cargando...</strong>
                        </p>
                    </div>
                </div>
            </div>

            <!-- SECCIÓN MEDIA - MIGAS DE PAN Y ACCIONES -->
            <div class="footer-middle">
                <div class="admin-breadcrumb" id="breadcrumbContainer">
                    <!-- El breadcrumb se llenará dinámicamente -->
                </div>
                <div class="admin-actions">
                    <button class="admin-action-btn" onclick="limpiarCache()">
                        <i class="fas fa-broom"></i> Limpiar caché
                    </button>
                    <button class="admin-action-btn" onclick="window.open('/admin/ayuda.html', '_blank')">
                        <i class="fas fa-question-circle"></i> Ayuda
                    </button>
                    <button class="admin-action-btn" onclick="irAlSitio()">
                        <i class="fas fa-external-link-alt"></i> Ver sitio
                    </button>
                </div>
            </div>

            <!-- SECCIÓN INFERIOR - COPYRIGHT Y ENLACES LEGALES -->
            <div class="footer-bottom">
                <div class="copyright">
                    <i class="fas fa-copyright"></i>
                    ${añoActual} IMCUFIDENE - Gobierno de México
                    <span class="admin-badge">
                        <i class="fas fa-crown"></i> Panel Administrativo
                    </span>
                </div>
                <div class="footer-links">
                    <a href="/terminos.html" target="_blank">
                        <i class="fas fa-file-contract"></i> Términos
                    </a>
                    <a href="/privacidad.html" target="_blank">
                        <i class="fas fa-lock"></i> Privacidad
                    </a>
                    <a href="/admin/logs.html">
                        <i class="fas fa-history"></i> Logs
                    </a>
                    <a href="/admin/configuracion.html">
                        <i class="fas fa-cog"></i> Configuración
                    </a>
                </div>
            </div>
        </footer>
    `;

    // Función para generar breadcrumb basado en la URL actual
    function generarBreadcrumb() {
        const path = window.location.pathname;
        const partes = path.split('/').filter(p => p && !p.includes('.html'));
        const container = document.getElementById('breadcrumbContainer');
        
        if (!container) return;

        let breadcrumbHTML = `
            <span class="breadcrumb-item">
                <i class="fas fa-home"></i> Admin
            </span>
        `;

        let acumPath = '';
        partes.forEach((parte, index) => {
            if (parte === 'admin') return;
            
            acumPath += '/' + parte;
            const esUltimo = index === partes.length - 1;
            
            breadcrumbHTML += `
                <i class="fas fa-chevron-right" style="color: #a57f2c; font-size: 0.7rem;"></i>
                <span class="breadcrumb-item ${esUltimo ? 'active' : ''}">
                    ${esUltimo ? parte : `<a href="${acumPath}" style="color: rgba(255,255,255,0.7); text-decoration: none;">${parte}</a>`}
                </span>
            `;
        });

        container.innerHTML = breadcrumbHTML;
    }

    // Función para cargar nombre del admin
    function cargarNombreAdmin() {
        const adminNameSpan = document.getElementById('adminName');
        if (adminNameSpan) {
            const userData = JSON.parse(localStorage.getItem('adminUser') || '{}');
            adminNameSpan.textContent = userData.nombre || 'Administrador';
        }
    }

    // Funciones de acción
    window.realizarBackup = function() {
        if (confirm('¿Iniciar backup del sistema ahora?')) {
            alert('Iniciando backup... (implementar lógica de backup)');
            // Aquí iría la lógica de backup con Firebase
        }
    };

    window.limpiarCache = function() {
        if (confirm('¿Limpiar caché del navegador?')) {
            caches.keys().then(names => {
                names.forEach(name => caches.delete(name));
            });
            alert('Caché limpiado correctamente');
        }
    };

    window.irAlSitio = function() {
        window.open('/', '_blank');
    };

    // Inicializar todo
    function initFooter() {
        generarBreadcrumb();
        cargarNombreAdmin();
        
        // Actualizar estadísticas si es necesario
        // setInterval(actualizarEstadisticas, 60000);
    }

    // Insertar en el placeholder
    const placeholder = document.getElementById('footer-admin-placeholder');
    if (placeholder) {
        placeholder.innerHTML = footerAdminHTML;
        initFooter();
    } else {
        // Si no hay placeholder, buscar el footer existente o insertar al final
        const existingFooter = document.querySelector('footer');
        if (existingFooter) {
            existingFooter.insertAdjacentHTML('afterend', footerAdminHTML);
        } else {
            document.body.insertAdjacentHTML('beforeend', footerAdminHTML);
        }
        initFooter();
    }
})();