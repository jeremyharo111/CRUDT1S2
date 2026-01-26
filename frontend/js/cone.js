// Configuracion API
const API_URL = 'https://localhost:7253/api/Clientes';

// Variables globales
let clienteIdEliminar = null;

// Elementos del DOM
const form = document.getElementById('clienteForm');
const formTitle = document.getElementById('formTitle');
const clienteId = document.getElementById('clienteId');
const tipoDocumento = document.getElementById('tipoDocumento');
const identificacion = document.getElementById('identificacion');
const nombres = document.getElementById('nombres');
const apellidos = document.getElementById('apellidos');
const correo = document.getElementById('correo');
const telefono = document.getElementById('telefono');
const fechaNacimiento = document.getElementById('fechaNacimiento');
const direccion = document.getElementById('direccion');
const btnCancelar = document.getElementById('btnCancelar');
const tablaClientes = document.getElementById('tablaClientes');
const mensajeVacio = document.getElementById('mensajeVacio');
const busqueda = document.getElementById('busqueda');
const btnBuscar = document.getElementById('btnBuscar');
const btnLimpiar = document.getElementById('btnLimpiar');
const modalConfirm = document.getElementById('modalConfirm');
const btnCancelModal = document.getElementById('btnCancelModal');
const btnConfirmDelete = document.getElementById('btnConfirmDelete');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    cargarClientes();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    form.addEventListener('submit', guardarCliente);
    btnCancelar.addEventListener('click', cancelarEdicion);
    btnBuscar.addEventListener('click', buscarClientes);
    btnLimpiar.addEventListener('click', limpiarBusqueda);
    btnCancelModal.addEventListener('click', cerrarModal);
    btnConfirmDelete.addEventListener('click', confirmarEliminar);
    
    busqueda.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarClientes();
    });
}

// Cargar todos los clientes
async function cargarClientes() {
    try {
        const response = await fetch(API_URL);
        const clientes = await response.json();
        renderizarTabla(clientes);
    } catch (error) {
        mostrarToast('Error al cargar clientes', 'error');
        console.error(error);
    }
}

// Buscar clientes
async function buscarClientes() {
    const termino = busqueda.value.trim();
    if (!termino) {
        cargarClientes();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar/${termino}`);
        const clientes = await response.json();
        renderizarTabla(clientes);
    } catch (error) {
        mostrarToast('Error en la busqueda', 'error');
        console.error(error);
    }
}

// Limpiar busqueda
function limpiarBusqueda() {
    busqueda.value = '';
    cargarClientes();
}

// Renderizar tabla
function renderizarTabla(clientes) {
    if (clientes.length === 0) {
        tablaClientes.innerHTML = '';
        mensajeVacio.classList.remove('hidden');
        return;
    }

    mensajeVacio.classList.add('hidden');
    tablaClientes.innerHTML = clientes.map(cliente => {
        // Formatear fechas
        const fechaNac = cliente.fechA_NACIMIENTO ? new Date(cliente.fechA_NACIMIENTO).toLocaleDateString('es-EC') : '-';
        const fechaReg = cliente.f_REGISTRO ? new Date(cliente.f_REGISTRO).toLocaleDateString('es-EC', { 
            year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' 
        }) : '-';
        const estadoBadge = cliente.estado 
            ? '<span class="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Activo</span>'
            : '<span class="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">Inactivo</span>';
        
        return `
        <tr class="hover:bg-gray-50">
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.iD_CLIENTE}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.tipO_DOCUMENTO}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.identificacion}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.nombres}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.apellidos}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.correo}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${cliente.telf}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${fechaNac}</td>
            <td class="px-4 py-3 text-sm text-gray-800">${fechaReg}</td>
            <td class="px-4 py-3 text-center">${estadoBadge}</td>
            <td class="px-4 py-3 text-center">
                <button onclick="editarCliente(${cliente.iD_CLIENTE})" class="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors mr-1">
                    Editar
                </button>
                <button onclick="abrirModalEliminar(${cliente.iD_CLIENTE})" class="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded hover:bg-orange-200 transition-colors">
                    Inactivar
                </button>
            </td>
        </tr>
    `}).join('');
}

// Guardar cliente (crear o actualizar)
async function guardarCliente(e) {
    e.preventDefault();

    const cliente = {
        tipO_DOCUMENTO: tipoDocumento.value,
        identificacion: identificacion.value,
        nombres: nombres.value,
        apellidos: apellidos.value,
        correo: correo.value,
        telf: telefono.value,
        fechA_NACIMIENTO: fechaNacimiento.value,
        direccioN_DOMICILIO: direccion.value || null,
        estado: true
    };

    try {
        let response;
        
        if (clienteId.value) {
            // Actualizar
            cliente.iD_CLIENTE = parseInt(clienteId.value);
            response = await fetch(`${API_URL}/${clienteId.value}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cliente)
            });
            mostrarToast('Cliente actualizado correctamente', 'success');
        } else {
            // Crear
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cliente)
            });
            mostrarToast('Cliente creado correctamente', 'success');
        }

        limpiarFormulario();
        cargarClientes();
    } catch (error) {
        mostrarToast('Error al guardar cliente', 'error');
        console.error(error);
    }
}

// Editar cliente
async function editarCliente(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const cliente = await response.json();

        clienteId.value = cliente.iD_CLIENTE;
        tipoDocumento.value = cliente.tipO_DOCUMENTO;
        identificacion.value = cliente.identificacion;
        nombres.value = cliente.nombres;
        apellidos.value = cliente.apellidos;
        correo.value = cliente.correo;
        telefono.value = cliente.telf;
        fechaNacimiento.value = cliente.fechA_NACIMIENTO || '';
        direccion.value = cliente.direccioN_DOMICILIO || '';

        formTitle.textContent = 'Editar Cliente';
        btnCancelar.classList.remove('hidden');
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        mostrarToast('Error al cargar cliente', 'error');
        console.error(error);
    }
}

// Cancelar edicion
function cancelarEdicion() {
    limpiarFormulario();
}

// Limpiar formulario
function limpiarFormulario() {
    form.reset();
    clienteId.value = '';
    formTitle.textContent = 'Nuevo Cliente';
    btnCancelar.classList.add('hidden');
}

// Modal eliminar
function abrirModalEliminar(id) {
    clienteIdEliminar = id;
    modalConfirm.classList.remove('hidden');
}

function cerrarModal() {
    clienteIdEliminar = null;
    modalConfirm.classList.add('hidden');
}

async function confirmarEliminar() {
    if (!clienteIdEliminar) return;

    try {
        await fetch(`${API_URL}/${clienteIdEliminar}`, {
            method: 'DELETE'
        });
        mostrarToast('Cliente inactivado correctamente', 'success');
        cerrarModal();
        cargarClientes();
    } catch (error) {
        mostrarToast('Error al inactivar cliente', 'error');
        console.error(error);
    }
}

// Toast notificacion
function mostrarToast(mensaje, tipo) {
    toastMessage.textContent = mensaje;
    
    if (tipo === 'success') {
        toast.className = 'fixed bottom-4 right-4 px-4 py-3 rounded-md shadow-lg bg-green-500 text-white transform translate-y-0 opacity-100 transition-all duration-300 z-50';
    } else {
        toast.className = 'fixed bottom-4 right-4 px-4 py-3 rounded-md shadow-lg bg-red-500 text-white transform translate-y-0 opacity-100 transition-all duration-300 z-50';
    }

    setTimeout(() => {
        toast.className = 'fixed bottom-4 right-4 px-4 py-3 rounded-md shadow-lg transform translate-y-20 opacity-0 transition-all duration-300 z-50';
    }, 3000);
}
