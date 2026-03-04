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

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Elementos del DOM
const alerta = document.getElementById('mensajeAlerta');
let imagenFile = null;

// Validar CURP (formato básico)
function validarCURP(curp) {
    const regex = /^[A-Z]{4}[0-9]{6}[H,M][A-Z]{5}[0-9]{2}$/;
    return regex.test(curp);
}

// Validar RFC (formato básico persona física)
function validarRFC(rfc) {
    const regex = /^[A-Z]{4}[0-9]{6}[A-Z0-9]{3}$/;
    return regex.test(rfc);
}

// Validar teléfono
function validarTelefono(tel) {
    const regex = /^[0-9]{10}$/;
    return regex.test(tel);
}

// Calcular fortaleza de contraseña
function calcularFortaleza(password) {
    let puntos = 0;
    
    if (password.length >= 8) puntos += 1;
    if (password.length >= 10) puntos += 1;
    if (/[A-Z]/.test(password)) puntos += 1;
    if (/[a-z]/.test(password)) puntos += 1;
    if (/[0-9]/.test(password)) puntos += 1;
    if (/[^A-Za-z0-9]/.test(password)) puntos += 1;
    
    if (puntos <= 2) return 'debil';
    if (puntos <= 4) return 'media';
    return 'fuerte';
}

// Actualizar indicador de fortaleza
function actualizarFortaleza() {
    const password = document.getElementById('password').value;
    const strength = calcularFortaleza(password);
    const bar = document.getElementById('passwordStrength').querySelector('.strength-bar');
    const text = document.getElementById('passwordStrength').querySelector('.strength-text');
    
    bar.className = 'strength-bar';
    bar.classList.add(strength);
    
    switch(strength) {
        case 'debil':
            text.textContent = 'Contraseña débil';
            text.style.color = '#dc3545';
            break;
        case 'media':
            text.textContent = 'Contraseña media';
            text.style.color = '#ffc107';
            break;
        case 'fuerte':
            text.textContent = 'Contraseña fuerte';
            text.style.color = '#28a745';
            break;
    }
}

// Validar coincidencia de contraseñas
function validarCoincidencia() {
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    const matchDiv = document.getElementById('passwordMatch');
    
    if (confirm.length === 0) {
        matchDiv.style.display = 'none';
        return;
    }
    
    if (password === confirm) {
        matchDiv.style.display = 'none';
        document.getElementById('confirmPassword').style.borderColor = '#28a745';
    } else {
        matchDiv.style.display = 'flex';
        document.getElementById('confirmPassword').style.borderColor = '#dc3545';
    }
}

// Toggle contraseña
window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
};

// Manejar subida de imagen
document.getElementById('imagen').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) { // 2MB
            mostrarAlerta('La imagen no debe superar los 2MB', 'error');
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
                <p>Foto seleccionada</p>
                <small>Haz clic para cambiar</small>
            `;
        };
        reader.readAsDataURL(file);
    }
});

// Mostrar alertas
function mostrarAlerta(mensaje, tipo) {
    alerta.textContent = mensaje;
    alerta.className = `alerta ${tipo}`;
    alerta.style.display = 'block';
    
    setTimeout(() => {
        alerta.style.display = 'none';
    }, 5000);
}

// Event listeners
document.getElementById('password').addEventListener('input', function() {
    actualizarFortaleza();
    validarCoincidencia();
});

document.getElementById('confirmPassword').addEventListener('input', validarCoincidencia);

// Formatear CURP a mayúsculas automáticamente
document.getElementById('curp').addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

document.getElementById('rfc').addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

// Función principal para guardar administrador
async function guardarAdministrador() {
    const btnGuardar = document.getElementById('btnGuardar');
    
    // Obtener valores
    const nombre = document.getElementById('nombre').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const curp = document.getElementById('curp').value.trim();
    const rfc = document.getElementById('rfc').value.trim();
    const telefono = document.getElementById('telefono').value.trim().replace(/\s/g, '');
    const estadoCivil = document.getElementById('estadoCivil').value;
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const rol = document.getElementById('rol').value;
    const activo = document.getElementById('activo').checked;
    const notas = document.getElementById('notas').value.trim();

    // Validaciones
    if (!nombre || !apellidos || !curp || !rfc || !telefono || !estadoCivil || !email || !password || !confirmPassword || !rol) {
        mostrarAlerta('Todos los campos obligatorios deben estar llenos', 'error');
        return;
    }

    if (!validarCURP(curp)) {
        mostrarAlerta('El formato del CURP no es válido', 'error');
        return;
    }

    if (!validarRFC(rfc)) {
        mostrarAlerta('El formato del RFC no es válido', 'error');
        return;
    }

    if (!validarTelefono(telefono)) {
        mostrarAlerta('El teléfono debe tener 10 dígitos', 'error');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarAlerta('Ingresa un correo electrónico válido', 'error');
        return;
    }

    if (password.length < 8) {
        mostrarAlerta('La contraseña debe tener al menos 8 caracteres', 'error');
        return;
    }

    if (password !== confirmPassword) {
        mostrarAlerta('Las contraseñas no coinciden', 'error');
        return;
    }

    try {
        btnGuardar.disabled = true;
        btnGuardar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registrando...';

        // Verificar que el usuario actual es superadmin
        if (!auth.currentUser) {
            mostrarAlerta('Debes iniciar sesión como superadmin', 'error');
            btnGuardar.disabled = false;
            btnGuardar.innerHTML = '<i class="fas fa-save"></i> Registrar Administrador';
            return;
        }

        // Crear usuario en Firebase Auth
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Subir imagen si existe
        let imagenUrl = '';
        if (imagenFile) {
            const storageRef = storage.ref();
            const imagenRef = storageRef.child(`administradores/${user.uid}_${Date.now()}.jpg`);
            await imagenRef.put(imagenFile);
            imagenUrl = await imagenRef.getDownloadURL();
        } else {
            // Imagen por defecto
            imagenUrl = 'https://firebasestorage.googleapis.com/v0/b/tu-proyecto.appspot.com/o/default-admin.png?alt=media';
        }

        // Datos del administrador
        const adminData = {
            uid: user.uid,
            nombre: nombre,
            apellidos: apellidos,
            curp: curp,
            rfc: rfc,
            telefono: telefono,
            estadoCivil: estadoCivil,
            email: email,
            imagen: imagenUrl,
            rol: rol,
            activo: activo,
            notas: notas || '',
            fechaRegistro: firebase.firestore.FieldValue.serverTimestamp(),
            registradoPor: auth.currentUser.uid,
            ultimoAcceso: null,
            intentosFallidos: 0,
            cuentaBloqueada: false
        };

        // Guardar en Firestore
        await db.collection('administradores').doc(user.uid).set(adminData);

        // Enviar correo de verificación
        await user.sendEmailVerification({
            url: 'https://tu-dominio.com/admin/login.html',
            handleCodeInApp: true
        });

        // Registrar analytics
        firebase.analytics().logEvent('admin_creado', {
            admin_uid: user.uid,
            rol: rol,
            creado_por: auth.currentUser.uid
        });

        mostrarAlerta('¡Administrador registrado exitosamente! Se ha enviado un correo de verificación.', 'exito');
        
        // Limpiar formulario
        document.getElementById('adminForm').reset();
        document.getElementById('imagePreview').innerHTML = `
            <i class="fas fa-user-circle"></i>
            <p>Haz clic para subir una foto</p>
            <small>Recomendado: 500x500px (máx 2MB)</small>
        `;
        document.getElementById('imagePreview').classList.remove('has-image');
        imagenFile = null;

        // Redirigir después de 3 segundos
        setTimeout(() => {
            window.location.href = `/admin/administradores/${user.uid}`;
        }, 3000);

    } catch (error) {
        console.error('Error registrando administrador:', error);
        
        let mensajeError = 'Error al registrar. Intenta de nuevo.';
        
        switch(error.code) {
            case 'auth/email-already-in-use':
                mensajeError = 'Este correo ya está registrado';
                break;
            case 'auth/invalid-email':
                mensajeError = 'Correo electrónico no válido';
                break;
            case 'auth/weak-password':
                mensajeError = 'La contraseña es muy débil';
                break;
        }
        
        mostrarAlerta(mensajeError, 'error');
        
        btnGuardar.disabled = false;
        btnGuardar.innerHTML = '<i class="fas fa-save"></i> Registrar Administrador';
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Verificar que el usuario actual es superadmin (opcional)
    // if (auth.currentUser) {
    //     // Verificar rol
    // } else {
    //     window.location.href = '/admin/login.html';
    // }
    
    firebase.analytics().logEvent('page_view', {
        page_title: 'Nuevo Administrador',
        page_location: window.location.href
    });
});