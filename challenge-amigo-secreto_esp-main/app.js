// Array para almacenar los nombres de los amigos
let amigos = [];

/**
 * Función para agregar un amigo a la lista.
 */
function agregarAmigo() {
    let inputAmigo = document.getElementById('amigo');
    let nombre = inputAmigo.value.trim();

    // Validar que el campo no esté vacío
    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }

    // Agregar el nombre al array
    amigos.push(nombre);

    // Actualizar la lista en el HTML
    let listaAmigos = document.getElementById('listaAmigos');
    let li = document.createElement('li');
    li.textContent = nombre;
    listaAmigos.appendChild(li);
    
    // Limpiar el campo de entrada
    inputAmigo.value = '';
    
    console.log(amigos); // Para verificar en la consola
}

/**
 * Función para realizar el sorteo del amigo secreto.
 */
function sortearAmigo() {
    // Validar que haya al menos 2 participantes para el sorteo
    if (amigos.length < 2) {
        alert('Debes tener al menos 2 amigos en la lista para realizar el sorteo.');
        return;
    }

    // Clonar el array para no modificar el original
    let amigosDesordenados = [...amigos];
    
    // Ordenar los amigos de forma aleatoria (algoritmo de Fisher-Yates)
    for (let i = amigosDesordenados.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [amigosDesordenados[i], amigosDesordenados[j]] = [amigosDesordenados[j], amigosDesordenados[i]];
    }

    // Mostrar el resultado del sorteo en la página
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpiar resultados anteriores

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement('li');
        let dador = amigos[i];
        let receptor = amigosDesordenados[i];
        
        // Asignar el amigo secreto, asegurando que no se regale a sí mismo
        if (dador === receptor) {
            // Si coincide, asigna el siguiente de la lista desordenada
            receptor = amigosDesordenados[(i + 1) % amigosDesordenados.length];
        }

        li.textContent = `${dador} --> ${receptor}`;
        resultado.appendChild(li);
    }
}