// ==========================
// src/api/fetch.js
// ==========================

// Función asíncrona para hacer una petición HTTP y obtener datos en formato JSON
export async function fetchJson(url) {
    // Hacemos la petición a la URL proporcionada
    const res = await fetch(url)

    // Si la respuesta no es correcta (status no OK), lanzamos un error
    if (!res.ok) throw new Error('Network error')

    // Convertimos la respuesta a JSON y la devolvemos
    return await res.json()
}