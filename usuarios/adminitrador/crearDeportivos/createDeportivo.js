// Configuración de Firebase
const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    projectId: "TU_PROYECTO",
    storageBucket: "TU_PROYECTO.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID",
    measurementId: "TU_MEASUREMENT_ID"
};

// Inicializar Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    firebase.analytics();
}

const db = firebase.firestore();
const storage = firebase.storage();
const auth = firebase.auth();

// Lista de disciplinas disponibles
const disciplinas = [
    { id: 'futbol', nombre: 'Fútbol', icono: 'fa-futbol' },
    { id: 'natacion', nombre: 'Natación', icono: 'fa-swimmer' },
    { id: 'atletismo', nombre: 'Atletismo', icono: 'fa-running' },
    { id: 'box', nombre: 'Box', icono: 'fa-fist-raised' },
    { id: 'basquet', nombre: 'Basquetbol', icono: 'fa-basketball-ball' },
    { id: 'gimnasio', nombre: 'Gimnasio', icono: 'fa-dumbbell' },
    { id: 'yoga', nombre: 'Yoga', icono: 'fa-child' },
    { id: 'zumba', nombre: 'Zumba', icono: 'fa-music' },
    { id: 'voleibol', nombre: 'Voleibol', icono: 'fa-volleyball-ball' },
    { id: 'taekwondo', nombre: 'Taekwondo', icono: 'fa-user-ninja' },
    { id: 'beisbol', nombre: 'Béisbol', icono: 'fa-baseball-ball' },
    { id: 'ciclismo', nombre: 'Ciclismo', icono: 'fa-bicycle' }
];

// Elementos del DOM
const alerta = document.getElementById('mensajeAlerta');
let imagenFile = null;

// Cargar disciplinas en el formulario
function cargarDisciplinas() {
    const container = document.getElementById('disciplinasContainer');
    container.innerHTML = '';
    
    disciplinas.forEach(disciplina => {
        const div = document.createElement('div');
        div.className = 'disciplina-checkbox';
        div.innerHTML = `
            <input type="checkbox" id="disc_${disciplina.id}" value="${disciplina.id}">
            <i class="fas ${disciplina.icono}"></i>
            <span>${disciplina.nombre}</span>
        `;
        container.appendChild(div);
    });
}

// Manejar la subida de imagen
document.getElementById('imagen').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB
            mostrarAlerta('La imagen no debe superar los 5MB', 'error');
            return;
        }
        
        imagenFile = file;
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            preview.style.backgroundImage = `url('${e.target.result}')`;
            preview.style.backgroundSize = 'cover';
            preview.style.backgroundPosition = 'center';
            preview.classList.add('has-image');
            preview.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <p>Imagen seleccionada: ${file.name}</p>
                <small>Haz clic para cambiar</small>
            `;
        };
        reader.readAsDataURL(file);
        actualizarVistaPrevia();
    }
});

// Actualizar vista previa en tiempo real
function actualizarVistaPrevia() {
    const nombre = document.getElementById('nombre').value || 'Deportivo Metropolitano';
    const descripcion = document.getElementById('descripcion').value || 'Descripción del deportivo';
    const ubicacion = document.getElementById('ubicacion').value || 'Dirección del deportivo';
    const telefono = document.getElementById('telefono').value || '55 5793 0441';
    const email = document.getElementById('email').value || 'deportivo@imcufidene.gob.mx';
    const horarioLV = document.getElementById('horarioLunesViernes').value;
    const horarioSab = document.getElementById('horarioSabados').value;
    const horarioDom = document.getElementById('horarioDomingos').value;
    
    // Disciplinas seleccionadas
    const disciplinasSeleccionadas = [];
    document.querySelectorAll('.disciplina-checkbox input:checked').forEach(cb => {
        const id = cb.value;
        const disciplina = disciplinas.find(d => d.id === id);
        if (disciplina) {
            disciplinasSeleccionadas.push(disciplina);
        }
    });

    // Construir vista previa
    const previewHTML = `
        <div class="preview-deportivo">
            <div class="preview-left" style="background-image: url('${imagenFile ? URL.createObjectURL(imagenFile) : 'https://images.unsplash.com/photo-1624882417407-6e2b92ab0c5f?q=80&w=2070&auto=format&fit=crop'}')">
                <div class="overlay"></div>
                <div class="content">
                    <i class="fas fa-map-marked-alt"></i>
                    <h2>${nombre}</h2>
                    <p>IMCUFIDENE</p>
                </div>
            </div>
            <div class="preview-right">
                <div class="info-content">
                    <h3><i class="fas fa-info-circle"></i> Descripción</h3>
                    <p class="descripcion">${descripcion}</p>

                    <h4><i class="fas fa-map-pin"></i> Ubicación</h4>
                    <p class="ubicacion">
                        <i class="fas fa-location-dot"></i> 
                        ${ubicacion}
                    </p>

                    <h4><i class="fas fa-dumbbell"></i> Disciplinas</h4>
                    <div class="disciplinas-grid">
                        ${disciplinasSeleccionadas.length > 0 ? 
                            disciplinasSeleccionadas.map(d => `
                                <div class="disciplina-item">
                                    <i class="fas ${d.icono}"></i> ${d.nombre}
                                </div>
                            `).join('') : 
                            '<p style="color: #999;">Selecciona las disciplinas disponibles</p>'
                        }
                    </div>

                    <h4><i class="fas fa-clock"></i> Horarios</h4>
                    <ul class="horarios">
                        <li><i class="fas fa-calendar-alt"></i> Lunes a viernes: ${horarioLV}</li>
                        <li><i class="fas fa-calendar-alt"></i> Sábados: ${horarioSab}</li>
                        <li><i class="fas fa-calendar-alt"></i> Domingos: ${horarioDom}</li>
                        <li><i class="fas fa-phone"></i> Teléfono: ${telefono}</li>
                        <li><i class="fas fa-envelope"></i> Email: ${email}</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

    document.getElementById('vistaPrevia').innerHTML = previewHTML;
}

// Event listeners para actualizar vista previa
document.getElementById('nombre').addEventListener('input', actualizarVistaPrevia);
document.getElementById('descripcion').addEventListener('input', actualizarVistaPrevia);
document.getElementById('ubicacion').addEventListener('input', actualizarVistaPrevia);
document.getElementById('telefono').addEventListener('input', actualizarVistaPrevia);
document.getElementById('email').addEventListener('input', actualizarVistaPrevia);
document.getElementById('horarioLunesViernes').addEventListener('input', actualizarVistaPrevia);
document.getElementById('horarioSabados').addEventListener('input', actualizarVistaPrevia);
document.getElementById('horarioDomingos').addEventListener('input', actualizarVistaPrevia);

// Mostrar alertas
function mostrarAlerta(mensaje, tipo) {
    alerta.textContent = mensaje;
    alerta.className = `alerta ${tipo}`;
    alerta.style.display = 'block';
    
    setTimeout(() => {
        alerta.style.display = 'none';
    }, 5000);
}

// Guardar deportivo
async function guardarDeportivo() {
    const btnGuardar = document.getElementById('btnGuardar');
    
    // Validaciones básicas
    const nombre = document.getElementById('nombre').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();
    const ubicacion = document.getElementById('ubicacion').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    
    if (!nombre || !descripcion || !ubicacion || !telefono || !email) {
        mostrarAlerta('Todos los campos obligatorios deben estar llenos', 'error');
        return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarAlerta('Ingresa un email válido', 'error');
        return;
    }

    // Disciplinas seleccionadas
    const disciplinasSeleccionadas = [];
    document.querySelectorAll('.disciplina-checkbox input:checked').forEach(cb => {
        disciplinasSeleccionadas.push(cb.value);
    });

    if (disciplinasSeleccionadas.length === 0) {
        mostrarAlerta('Debes seleccionar al menos una disciplina', 'error');
        return;
    }

    try {
        btnGuardar.disabled = true;
        btnGuardar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';

        // Verificar autenticación
        if (!auth.currentUser) {
            mostrarAlerta('Debes iniciar sesión para guardar', 'error');
            btnGuardar.disabled = false;
            btnGuardar.innerHTML = '<i class="fas fa-save"></i> Guardar Deportivo';
            return;
        }

        // Subir imagen si existe
        let imagenUrl = '';
        if (imagenFile) {
            const storageRef = storage.ref();
            const imagenRef = storageRef.child(`deportivos/${Date.now()}_${imagenFile.name}`);
            await imagenRef.put(imagenFile);
            imagenUrl = await imagenRef.getDownloadURL();
        } else {
            // Imagen por defecto
            imagenUrl = 'https://images.unsplash.com/photo-1624882417407-6e2b92ab0c5f?q=80&w=2070&auto=format&fit=crop';
        }

        // Construir objeto del deportivo
        const deportivoData = {
            nombre: nombre,
            descripcion: descripcion,
            ubicacion: ubicacion,
            telefono: telefono,
            email: email,
            horarios: {
                lunesViernes: document.getElementById('horarioLunesViernes').value,
                sabados: document.getElementById('horarioSabados').value,
                domingos: document.getElementById('horarioDomingos').value
            },
            disciplinas: disciplinasSeleccionadas,
            imagen: imagenUrl,
            mapsUrl: document.getElementById('mapsUrl').value || '',
            activo: document.getElementById('activo').checked,
            fechaRegistro: firebase.firestore.FieldValue.serverTimestamp(),
            registradoPor: auth.currentUser?.uid || 'sistema',
            visitas: 0,
            calificacion: 0,
            totalResenas: 0
        };

        // Guardar en Firestore
        const docRef = await db.collection('deportivos').add(deportivoData);

        // Registrar analytics
        firebase.analytics().logEvent('deportivo_creado', {
            deportivo_id: docRef.id,
            nombre: nombre
        });

        mostrarAlerta('¡Deportivo guardado exitosamente!', 'exito');
        
        // Limpiar formulario o redirigir
        setTimeout(() => {
            window.location.href = `/admin/deportivos/${docRef.id}`;
        }, 2000);

    } catch (error) {
        console.error('Error guardando deportivo:', error);
        mostrarAlerta('Error al guardar el deportivo. Intenta de nuevo.', 'error');
        
        btnGuardar.disabled = false;
        btnGuardar.innerHTML = '<i class="fas fa-save"></i> Guardar Deportivo';
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    cargarDisciplinas();
    actualizarVistaPrevia();
    
    // Agregar event listeners para checkboxes
    document.querySelectorAll('.disciplina-checkbox input').forEach(cb => {
        cb.addEventListener('change', actualizarVistaPrevia);
    });
    
    firebase.analytics().logEvent('page_view', {
        page_title: 'Nuevo Deportivo Admin',
        page_location: window.location.href
    });
});