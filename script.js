// Precios de las categorías de boletos
const PRECIOS = {
    vip: 50.00,
    butacas: 30.00,
    generales: 15.00
};

// Variables para almacenar los totales
let totalVip = 0;
let totalButacas = 0;
let totalGenerales = 0;
let montoVip = 0;
let montoButacas = 0;
let montoGenerales = 0;

// Elementos del DOM
const ventaForm = document.getElementById('ventaForm');
const nombreClienteInput = document.getElementById('nombreCliente');
const cantidadVipInput = document.getElementById('cantidadVip');
const cantidadButacasInput = document.getElementById('cantidadButacas');
const cantidadGeneralesInput = document.getElementById('cantidadGenerales');
const totalVentaSpan = document.getElementById('totalVenta');
const btnRegistrar = document.getElementById('btnRegistrar');
const btnLimpiar = document.getElementById('btnLimpiar');

// Elementos para mostrar los totales
const totalVipSpan = document.getElementById('totalVip');
const totalButacasSpan = document.getElementById('totalButacas');
const totalGeneralesSpan = document.getElementById('totalGenerales');
const montoVipSpan = document.getElementById('montoVip');
const montoButacasSpan = document.getElementById('montoButacas');
const montoGeneralesSpan = document.getElementById('montoGenerales');
const totalBoletosSpan = document.getElementById('totalBoletos');
const montoTotalSpan = document.getElementById('montoTotal');

// Elementos del modal
const confirmModal = document.getElementById('confirmModal');
const confirmMessage = document.getElementById('confirmMessage');
const confirmCancel = document.getElementById('confirmCancel');
const confirmAccept = document.getElementById('confirmAccept');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    // Configurar eventos para los botones de cantidad
    document.querySelectorAll('.btn-cantidad').forEach(button => {
        button.addEventListener('click', manejarCambioCantidad);
    });
    
    // Configurar eventos para los inputs de cantidad
    cantidadVipInput.addEventListener('input', calcularTotalVenta);
    cantidadButacasInput.addEventListener('input', calcularTotalVenta);
    cantidadGeneralesInput.addEventListener('input', calcularTotalVenta);
    
    // Configurar evento para el formulario
    ventaForm.addEventListener('submit', registrarVenta);
    
    // Configurar evento para el botón limpiar
    btnLimpiar.addEventListener('click', mostrarConfirmacionLimpiar);
    
    // Configurar eventos del modal
    confirmCancel.addEventListener('click', cerrarModal);
    confirmAccept.addEventListener('click', limpiarRegistros);
    
    // Cerrar modal al hacer clic fuera del contenido
    confirmModal.addEventListener('click', function(e) {
        if (e.target === confirmModal) {
            cerrarModal();
        }
    });
    
    // Calcular total inicial
    calcularTotalVenta();
});

// Función para manejar cambios en la cantidad de boletos
function manejarCambioCantidad(event) {
    const boton = event.target;
    const categoria = boton.getAttribute('data-categoria');
    const accion = boton.getAttribute('data-accion');
    
    let input;
    switch(categoria) {
        case 'vip':
            input = cantidadVipInput;
            break;
        case 'butacas':
            input = cantidadButacasInput;
            break;
        case 'generales':
            input = cantidadGeneralesInput;
            break;
    }
    
    let valorActual = parseInt(input.value) || 0;
    
    if (accion === 'sumar') {
        input.value = valorActual + 1;
    } else if (accion === 'restar' && valorActual > 0) {
        input.value = valorActual - 1;
    }
    
    calcularTotalVenta();
}

// Función para calcular el total de la venta actual
function calcularTotalVenta() {
    const cantidadVip = parseInt(cantidadVipInput.value) || 0;
    const cantidadButacas = parseInt(cantidadButacasInput.value) || 0;
    const cantidadGenerales = parseInt(cantidadGeneralesInput.value) || 0;
    
    const total = (cantidadVip * PRECIOS.vip) + 
                  (cantidadButacas * PRECIOS.butacas) + 
                  (cantidadGenerales * PRECIOS.generales);
    
    totalVentaSpan.textContent = `$${total.toFixed(2)}`;
    
    // Aplicar animación al cambiar el total
    totalVentaSpan.classList.add('pulse');
    setTimeout(() => {
        totalVentaSpan.classList.remove('pulse');
    }, 500);
}

// Función para mostrar notificación Toast
function mostrarToast(mensaje, tipo = 'info', titulo = '') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    
    // Iconos según el tipo
    const iconos = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${iconos[tipo] || iconos.info}</div>
        <div class="toast-content">
            ${titulo ? `<div class="toast-title">${titulo}</div>` : ''}
            <div class="toast-message">${mensaje}</div>
        </div>
        <button class="toast-close">&times;</button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Mostrar toast con animación
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Configurar botón de cerrar
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        cerrarToast(toast);
    });
    
    // Cerrar automáticamente después de 5 segundos
    setTimeout(() => {
        if (toast.parentNode) {
            cerrarToast(toast);
        }
    }, 5000);
}

// Función para cerrar toast con animación
function cerrarToast(toast) {
    toast.classList.remove('show');
    toast.classList.add('hide');
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}

// Función para mostrar modal de confirmación
function mostrarConfirmacionLimpiar() {
    confirmMessage.textContent = '¿Está seguro de que desea limpiar todos los registros? Esta acción no se puede deshacer.';
    confirmModal.classList.add('show');
    
    // Enfocar el botón de cancelar por defecto
    setTimeout(() => {
        confirmCancel.focus();
    }, 100);
}

// Función para cerrar modal
function cerrarModal() {
    confirmModal.classList.remove('show');
}

// Función para registrar una venta
function registrarVenta(event) {
    event.preventDefault();
    
    const nombreCliente = nombreClienteInput.value.trim();
    const cantidadVip = parseInt(cantidadVipInput.value) || 0;
    const cantidadButacas = parseInt(cantidadButacasInput.value) || 0;
    const cantidadGenerales = parseInt(cantidadGeneralesInput.value) || 0;
    
    // Validaciones
    if (!nombreCliente) {
        mostrarToast('Por favor, ingrese el nombre del cliente.', 'error', 'Error de Validación');
        nombreClienteInput.focus();
        return;
    }
    
    if (cantidadVip === 0 && cantidadButacas === 0 && cantidadGenerales === 0) {
        mostrarToast('Por favor, seleccione al menos un boleto.', 'error', 'Error de Validación');
        return;
    }
    
    // Actualizar totales
    totalVip += cantidadVip;
    totalButacas += cantidadButacas;
    totalGenerales += cantidadGenerales;
    
    montoVip += cantidadVip * PRECIOS.vip;
    montoButacas += cantidadButacas * PRECIOS.butacas;
    montoGenerales += cantidadGenerales * PRECIOS.generales;
    
    // Actualizar la interfaz
    actualizarResumen();
    
    // Mostrar confirmación
    const totalVenta = (cantidadVip * PRECIOS.vip) + 
                      (cantidadButacas * PRECIOS.butacas) + 
                      (cantidadGenerales * PRECIOS.generales);
    
    mostrarToast(
        `Venta registrada para ${nombreCliente}. Total: $${totalVenta.toFixed(2)}`, 
        'success', 
        'Venta Exitosa'
    );
    
    // Limpiar formulario
    ventaForm.reset();
    calcularTotalVenta();
}

// Función para actualizar el resumen de ventas
function actualizarResumen() {
    totalVipSpan.textContent = totalVip;
    totalButacasSpan.textContent = totalButacas;
    totalGeneralesSpan.textContent = totalGenerales;
    
    montoVipSpan.textContent = montoVip.toFixed(2);
    montoButacasSpan.textContent = montoButacas.toFixed(2);
    montoGeneralesSpan.textContent = montoGenerales.toFixed(2);
    
    const totalBoletos = totalVip + totalButacas + totalGenerales;
    const montoTotal = montoVip + montoButacas + montoGenerales;
    
    totalBoletosSpan.textContent = totalBoletos;
    montoTotalSpan.textContent = montoTotal.toFixed(2);
    
    // Aplicar animación al actualizar
    document.querySelector('.resumen-total').classList.add('pulse');
    setTimeout(() => {
        document.querySelector('.resumen-total').classList.remove('pulse');
    }, 500);
}

// Función para limpiar todos los registros
function limpiarRegistros() {
    totalVip = 0;
    totalButacas = 0;
    totalGenerales = 0;
    montoVip = 0;
    montoButacas = 0;
    montoGenerales = 0;
    
    actualizarResumen();
    cerrarModal();
    
    mostrarToast('Todos los registros han sido limpiados exitosamente.', 'success', 'Registros Limpiados');
}